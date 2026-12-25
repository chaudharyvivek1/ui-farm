var Wb=Object.create;var wp=Object.defineProperty;var ey=Object.getOwnPropertyDescriptor;var ny=Object.getOwnPropertyNames;var ty=Object.getPrototypeOf,ay=Object.prototype.hasOwnProperty;var Kn=(e,n)=>()=>{try{return n||e((n={exports:{}}).exports,n),n.exports}catch(t){throw n=0,t}};var ly=(e,n,t,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let l of ny(n))!ay.call(e,l)&&l!==t&&wp(e,l,{get:()=>n[l],enumerable:!(a=ey(n,l))||a.enumerable});return e};var C=(e,n,t)=>(t=e!=null?Wb(ty(e)):{},ly(n||!e||!e.__esModule?wp(t,"default",{value:e,enumerable:!0}):t,e));var Op=Kn(j=>{"use strict";var $s=Symbol.for("react.transitional.element"),ry=Symbol.for("react.portal"),iy=Symbol.for("react.fragment"),oy=Symbol.for("react.strict_mode"),sy=Symbol.for("react.profiler"),uy=Symbol.for("react.consumer"),cy=Symbol.for("react.context"),dy=Symbol.for("react.forward_ref"),py=Symbol.for("react.suspense"),fy=Symbol.for("react.memo"),kp=Symbol.for("react.lazy"),my=Symbol.for("react.activity"),gy=Symbol.for("react.view_transition"),Np=Symbol.iterator;function hy(e){return e===null||typeof e!="object"?null:(e=Np&&e[Np]||e["@@iterator"],typeof e=="function"?e:null)}var Ap={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Rp=Object.assign,Ep={};function ol(e,n,t){this.props=e,this.context=n,this.refs=Ep,this.updater=t||Ap}ol.prototype.isReactComponent={};ol.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};ol.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Dp(){}Dp.prototype=ol.prototype;function Ps(e,n,t){this.props=e,this.context=n,this.refs=Ep,this.updater=t||Ap}var Ws=Ps.prototype=new Dp;Ws.constructor=Ps;Rp(Ws,ol.prototype);Ws.isPureReactComponent=!0;var Tp=Array.isArray;function Js(){}var ae={H:null,A:null,T:null,S:null},zp=Object.prototype.hasOwnProperty;function eu(e,n,t){var a=t.ref;return{$$typeof:$s,type:e,key:n,ref:a!==void 0?a:null,props:t}}function vy(e,n){return eu(e.type,n,e.props)}function nu(e){return typeof e=="object"&&e!==null&&e.$$typeof===$s}function by(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Sp=/\/+/g;function Fs(e,n){return typeof e=="object"&&e!==null&&e.key!=null?by(""+e.key):n.toString(36)}function yy(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Js,Js):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function il(e,n,t,a,l){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(r){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case $s:case ry:i=!0;break;case kp:return i=e._init,il(i(e._payload),n,t,a,l)}}if(i)return l=l(e),i=a===""?"."+Fs(e,0):a,Tp(l)?(t="",i!=null&&(t=i.replace(Sp,"$&/")+"/"),il(l,n,t,"",function(u){return u})):l!=null&&(nu(l)&&(l=vy(l,t+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(Sp,"$&/")+"/")+i)),n.push(l)),1;i=0;var o=a===""?".":a+":";if(Tp(e))for(var s=0;s<e.length;s++)a=e[s],r=o+Fs(a,s),i+=il(a,n,t,r,l);else if(s=hy(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,r=o+Fs(a,s++),i+=il(a,n,t,r,l);else if(r==="object"){if(typeof e.then=="function")return il(yy(e),n,t,a,l);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return i}function Ii(e,n,t){if(e==null)return e;var a=[],l=0;return il(e,a,"","",function(r){return n.call(t,r,l++)}),a}function xy(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Cp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Mp(e){var n=ae.T,t={};t.types=n!==null?n.types:null,ae.T=t;try{var a=e(),l=ae.S;l!==null&&l(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Js,Cp)}catch(r){Cp(r)}finally{n!==null&&t.types!==null&&(n.types=t.types),ae.T=n}}function Bp(e){var n=ae.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Mp(Bp.bind(null,e))}var wy={map:Ii,forEach:function(e,n,t){Ii(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Ii(e,function(){n++}),n},toArray:function(e){return Ii(e,function(n){return n})||[]},only:function(e){if(!nu(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};j.Activity=my;j.Children=wy;j.Component=ol;j.Fragment=iy;j.Profiler=sy;j.PureComponent=Ps;j.StrictMode=oy;j.Suspense=py;j.ViewTransition=gy;j.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ae;j.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ae.H.useMemoCache(e)}};j.addTransitionType=Bp;j.cache=function(e){return function(){return e.apply(null,arguments)}};j.cacheSignal=function(){return null};j.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Rp({},e.props),l=e.key;if(n!=null)for(r in n.key!==void 0&&(l=""+n.key),n)!zp.call(n,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&n.ref===void 0||(a[r]=n[r]);var r=arguments.length-2;if(r===1)a.children=t;else if(1<r){for(var i=Array(r),o=0;o<r;o++)i[o]=arguments[o+2];a.children=i}return eu(e.type,l,a)};j.createContext=function(e){return e={$$typeof:cy,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:uy,_context:e},e};j.createElement=function(e,n,t){var a,l={},r=null;if(n!=null)for(a in n.key!==void 0&&(r=""+n.key),n)zp.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=n[a]);var i=arguments.length-2;if(i===1)l.children=t;else if(1<i){for(var o=Array(i),s=0;s<i;s++)o[s]=arguments[s+2];l.children=o}if(e&&e.defaultProps)for(a in i=e.defaultProps,i)l[a]===void 0&&(l[a]=i[a]);return eu(e,r,l)};j.createRef=function(){return{current:null}};j.forwardRef=function(e){return{$$typeof:dy,render:e}};j.isValidElement=nu;j.lazy=function(e){return{$$typeof:kp,_payload:{_status:-1,_result:e},_init:xy}};j.memo=function(e,n){return{$$typeof:fy,type:e,compare:n===void 0?null:n}};j.startTransition=Mp;j.unstable_useCacheRefresh=function(){return ae.H.useCacheRefresh()};j.use=function(e){return ae.H.use(e)};j.useActionState=function(e,n,t){return ae.H.useActionState(e,n,t)};j.useCallback=function(e,n){return ae.H.useCallback(e,n)};j.useContext=function(e){return ae.H.useContext(e)};j.useDebugValue=function(){};j.useDeferredValue=function(e,n){return ae.H.useDeferredValue(e,n)};j.useEffect=function(e,n){return ae.H.useEffect(e,n)};j.useEffectEvent=function(e){return ae.H.useEffectEvent(e)};j.useId=function(){return ae.H.useId()};j.useImperativeHandle=function(e,n,t){return ae.H.useImperativeHandle(e,n,t)};j.useInsertionEffect=function(e,n){return ae.H.useInsertionEffect(e,n)};j.useLayoutEffect=function(e,n){return ae.H.useLayoutEffect(e,n)};j.useMemo=function(e,n){return ae.H.useMemo(e,n)};j.useOptimistic=function(e,n){return ae.H.useOptimistic(e,n)};j.useReducer=function(e,n,t){return ae.H.useReducer(e,n,t)};j.useRef=function(e){return ae.H.useRef(e)};j.useState=function(e){return ae.H.useState(e)};j.useSyncExternalStore=function(e,n,t){return ae.H.useSyncExternalStore(e,n,t)};j.useTransition=function(){return ae.H.useTransition()};j.version="19.3.1"});var Ne=Kn((RN,jp)=>{"use strict";jp.exports=Op()});var Zp=Kn(se=>{"use strict";function ru(e,n){var t=e.length;e.push(n);e:for(;0<t;){var a=t-1>>>1,l=e[a];if(0<qi(l,n))e[a]=n,e[t]=l,t=a;else break e}}function Fn(e){return e.length===0?null:e[0]}function Yi(e){if(e.length===0)return null;var n=e[0],t=e.pop();if(t!==n){e[0]=t;e:for(var a=0,l=e.length,r=l>>>1;a<r;){var i=2*(a+1)-1,o=e[i],s=i+1,u=e[s];if(0>qi(o,t))s<l&&0>qi(u,o)?(e[a]=u,e[s]=t,a=s):(e[a]=o,e[i]=t,a=i);else if(s<l&&0>qi(u,t))e[a]=u,e[s]=t,a=s;else break e}}return n}function qi(e,n){var t=e.sortIndex-n.sortIndex;return t!==0?t:e.id-n.id}se.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Hp=performance,se.unstable_now=function(){return Hp.now()}):(tu=Date,_p=tu.now(),se.unstable_now=function(){return tu.now()-_p});var Hp,tu,_p,dt=[],Ot=[],Ny=1,Cn=null,Ie=3,iu=!1,br=!1,yr=!1,ou=!1,Up=typeof setTimeout=="function"?setTimeout:null,Ip=typeof clearTimeout=="function"?clearTimeout:null,Lp=typeof setImmediate<"u"?setImmediate:null;function Gi(e){for(var n=Fn(Ot);n!==null;){if(n.callback===null)Yi(Ot);else if(n.startTime<=e)Yi(Ot),n.sortIndex=n.expirationTime,ru(dt,n);else break;n=Fn(Ot)}}function su(e){if(yr=!1,Gi(e),!br)if(Fn(dt)!==null)br=!0,ul||(ul=!0,sl());else{var n=Fn(Ot);n!==null&&uu(su,n.startTime-e)}}var ul=!1,xr=-1,qp=5,Gp=-1;function Yp(){return ou?!0:!(se.unstable_now()-Gp<qp)}function au(){if(ou=!1,ul){var e=se.unstable_now();Gp=e;var n=!0;try{e:{br=!1,yr&&(yr=!1,Ip(xr),xr=-1),iu=!0;var t=Ie;try{n:{for(Gi(e),Cn=Fn(dt);Cn!==null&&!(Cn.expirationTime>e&&Yp());){var a=Cn.callback;if(typeof a=="function"){Cn.callback=null,Ie=Cn.priorityLevel;var l=a(Cn.expirationTime<=e);if(e=se.unstable_now(),typeof l=="function"){Cn.callback=l,Gi(e),n=!0;break n}Cn===Fn(dt)&&Yi(dt),Gi(e)}else Yi(dt);Cn=Fn(dt)}if(Cn!==null)n=!0;else{var r=Fn(Ot);r!==null&&uu(su,r.startTime-e),n=!1}}break e}finally{Cn=null,Ie=t,iu=!1}n=void 0}}finally{n?sl():ul=!1}}}var sl;typeof Lp=="function"?sl=function(){Lp(au)}:typeof MessageChannel<"u"?(lu=new MessageChannel,Vp=lu.port2,lu.port1.onmessage=au,sl=function(){Vp.postMessage(null)}):sl=function(){Up(au,0)};var lu,Vp;function uu(e,n){xr=Up(function(){e(se.unstable_now())},n)}se.unstable_IdlePriority=5;se.unstable_ImmediatePriority=1;se.unstable_LowPriority=4;se.unstable_NormalPriority=3;se.unstable_Profiling=null;se.unstable_UserBlockingPriority=2;se.unstable_cancelCallback=function(e){e.callback=null};se.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):qp=0<e?Math.floor(1e3/e):5};se.unstable_getCurrentPriorityLevel=function(){return Ie};se.unstable_next=function(e){switch(Ie){case 1:case 2:case 3:var n=3;break;default:n=Ie}var t=Ie;Ie=n;try{return e()}finally{Ie=t}};se.unstable_requestPaint=function(){ou=!0};se.unstable_runWithPriority=function(e,n){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=Ie;Ie=e;try{return n()}finally{Ie=t}};se.unstable_scheduleCallback=function(e,n,t){var a=se.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?a+t:a):t=a,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=t+l,e={id:Ny++,callback:n,priorityLevel:e,startTime:t,expirationTime:l,sortIndex:-1},t>a?(e.sortIndex=t,ru(Ot,e),Fn(dt)===null&&e===Fn(Ot)&&(yr?(Ip(xr),xr=-1):yr=!0,uu(su,t-a))):(e.sortIndex=l,ru(dt,e),br||iu||(br=!0,ul||(ul=!0,sl()))),e};se.unstable_shouldYield=Yp;se.unstable_wrapCallback=function(e){var n=Ie;return function(){var t=Ie;Ie=n;try{return e.apply(this,arguments)}finally{Ie=t}}}});var Xp=Kn((DN,Qp)=>{"use strict";Qp.exports=Zp()});var Jp=Kn(qe=>{"use strict";var Ty=Ne();function Fp(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function jt(){}var Ke={d:{f:jt,r:function(){throw Error(Fp(522))},D:jt,C:jt,L:jt,m:jt,X:jt,S:jt,M:jt},p:0,findDOMNode:null},Sy=Symbol.for("react.portal"),Cy=Symbol.for("react.recoverable"),Kp=Symbol.for("react.optimistic_key");function ky(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Sy,key:a==null?null:a===Kp?Kp:""+a,children:e,containerInfo:n,implementation:t}}var wr=Ty.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Zi(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}qe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ke;qe.browser=function(e){return{$$typeof:Cy,_reason:e}};qe.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Fp(299));return ky(e,n,null,t)};qe.flushSync=function(e){var n=wr.T,t=Ke.p;try{if(wr.T=null,Ke.p=2,e)return e()}finally{wr.T=n,Ke.p=t,Ke.d.f()}};qe.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Ke.d.C(e,n))};qe.prefetchDNS=function(e){typeof e=="string"&&Ke.d.D(e)};qe.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Zi(t,n.crossOrigin),l=typeof n.integrity=="string"?n.integrity:void 0,r=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?Ke.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:r}):t==="script"&&Ke.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:r,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};qe.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Zi(n.as,n.crossOrigin);Ke.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&Ke.d.M(e)};qe.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Zi(t,n.crossOrigin);Ke.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};qe.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Zi(n.as,n.crossOrigin);Ke.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else Ke.d.m(e)};qe.requestFormReset=function(e){Ke.d.r(e)};qe.unstable_batchedUpdates=function(e,n){return e(n)};qe.useFormState=function(e,n,t){return wr.H.useFormState(e,n,t)};qe.useFormStatus=function(){return wr.H.useHostTransitionStatus()};qe.version="19.3.1"});var Wp=Kn((MN,Pp)=>{"use strict";function $p(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($p)}catch(e){console.error(e)}}$p(),Pp.exports=Jp()});var Uv=Kn(As=>{"use strict";var Ce=Xp(),Vm=Ne(),Ay=Wp();function N(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Um(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function si(e){for(var n=e,t=n;t&&!t.alternate;)n=t,(n.flags&4098)!==0&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Im(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function qm(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ef(e){if(si(e)!==e)throw Error(N(188))}function Ry(e){var n=e.alternate;if(!n){if(n=si(e),n===null)throw Error(N(188));return n!==e?null:e}for(var t=e,a=n;;){var l=t.return;if(l===null)break;var r=l.alternate;if(r===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===t)return ef(l),e;if(r===a)return ef(l),n;r=r.sibling}throw Error(N(188))}if(t.return!==a.return)t=l,a=r;else{for(var i=!1,o=l.child;o;){if(o===t){i=!0,t=l,a=r;break}if(o===a){i=!0,a=l,t=r;break}o=o.sibling}if(!i){for(o=r.child;o;){if(o===t){i=!0,t=r,a=l;break}if(o===a){i=!0,a=r,t=l;break}o=o.sibling}if(!i)throw Error(N(189))}}if(t.alternate!==a)throw Error(N(190))}if(t.tag!==3)throw Error(N(188));return t.stateNode.current===t?e:n}function Gm(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Gm(e),n!==null)return n;e=e.sibling}return null}function cn(e,n,t,a,l,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,l,r)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&cn(e.child,n,t,a,l,r))return!0;e=e.sibling}return!1}function Ia(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function nf(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Ym(e){var n=[null,null],t=Ia(e);return t===null||Zm(n,e,t.child,{foundSelf:!1}),n}function Zm(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Zm(e,n,t.child,a))return!0;t=t.sibling}return!1}function Se(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(N(559))}}var hl=null,Iu=null;function Ey(e,n,t){return e===t?!0:e===n?(hl=e,!0):!1}function Dy(e,n,t){return e===t?(Iu=e,!1):e===n?(Iu!==null&&(hl=e),!0):!1}function tf(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function qu(e,n,t){for(var a=0,l=e;l;l=t(l))a++;l=0;for(var r=n;r;r=t(r))l++;for(;0<a-l;)e=t(e),a--;for(;0<l-a;)n=t(n),l--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var te=Object.assign,zy=Symbol.for("react.element"),Qi=Symbol.for("react.transitional.element"),Rr=Symbol.for("react.portal"),vl=Symbol.for("react.fragment"),Qm=Symbol.for("react.strict_mode"),Gu=Symbol.for("react.profiler"),Xm=Symbol.for("react.consumer"),nt=Symbol.for("react.context"),Pc=Symbol.for("react.forward_ref"),Yu=Symbol.for("react.suspense"),Zu=Symbol.for("react.suspense_list"),Wc=Symbol.for("react.memo"),Vt=Symbol.for("react.lazy"),Qu=Symbol.for("react.activity"),My=Symbol.for("react.legacy_hidden"),By=Symbol.for("react.memo_cache_sentinel"),Xu=Symbol.for("react.view_transition"),Oy=Symbol.for("react.recoverable"),af=Symbol.iterator;function Nr(e){return e===null||typeof e!="object"?null:(e=af&&e[af]||e["@@iterator"],typeof e=="function"?e:null)}var jy=Symbol.for("react.client.reference");function Ku(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===jy?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case vl:return"Fragment";case Gu:return"Profiler";case Qm:return"StrictMode";case Yu:return"Suspense";case Zu:return"SuspenseList";case Qu:return"Activity";case Xu:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Rr:return"Portal";case nt:return e.displayName||"Context";case Xm:return(e._context.displayName||"Context")+".Consumer";case Pc:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Wc:return n=e.displayName||null,n!==null?n:Ku(e.type)||"Memo";case Vt:n=e._payload,e=e._init;try{return Ku(e(n))}catch{}}return null}var Er=Array.isArray,B=Vm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Q=Ay.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ra={pending:!1,data:null,method:null,action:null},Fu=[],bl=-1;function st(e){return{current:e}}function _e(e){0>bl||(e.current=Fu[bl],Fu[bl]=null,bl--)}function ie(e,n){bl++,Fu[bl]=e.current,e.current=n}var rt=st(null),Qr=st(null),Kt=st(null),Bo=st(null);function Oo(e,n){switch(ie(Kt,n),ie(Qr,e),ie(rt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?bm(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=bm(n),e=gv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}_e(rt),ie(rt,e)}function Ll(){_e(rt),_e(Qr),_e(Kt)}function Ju(e){var n=e.memoizedState;n!==null&&(Kl._currentValue=n.memoizedState,ie(Bo,e)),n=rt.current;var t=gv(n,e.type);n!==t&&(ie(Qr,e),ie(rt,t))}function jo(e){Qr.current===e&&(_e(rt),_e(Qr)),Bo.current===e&&(_e(Bo),Kl._currentValue=Ra)}var cu,lf;function _t(e){if(cu===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);cu=n&&n[1]||"",lf=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+cu+e+lf}var du=!1;function pu(e,n){if(!e||du)return"";du=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var v=function(){throw Error()};if(Object.defineProperty(v.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(v,[])}catch(x){var p=x}Reflect.construct(e,[],v)}else{try{v.call()}catch(x){p=x}v=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),v=!0,new e}finally{v&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(x){p=x}(v=e())&&typeof v.catch=="function"&&v.catch(function(){})}}catch(x){if(x&&p&&typeof x.stack=="string")return[x.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),i=r[0],o=r[1];if(i&&o){var s=i.split(`
`),u=o.split(`
`);for(l=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;l<u.length&&!u[l].includes("DetermineComponentFrameRoot");)l++;if(a===s.length||l===u.length)for(a=s.length-1,l=u.length-1;1<=a&&0<=l&&s[a]!==u[l];)l--;for(;1<=a&&0<=l;a--,l--)if(s[a]!==u[l]){if(a!==1||l!==1)do if(a--,l--,0>l||s[a]!==u[l]){var d=`
`+s[a].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=a&&0<=l);break}}}finally{du=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?_t(t):""}function Hy(e,n){switch(e.tag){case 26:case 27:case 5:return _t(e.type);case 16:return _t("Lazy");case 13:return e.child!==n&&n!==null?_t("Suspense Fallback"):_t("Suspense");case 19:return _t("SuspenseList");case 0:case 15:return pu(e.type,!1);case 11:return pu(e.type.render,!1);case 1:return pu(e.type,!0);case 31:return _t("Activity");case 30:return _t("ViewTransition");default:return""}}function rf(e){try{var n="",t=null;do n+=Hy(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var $u=Object.prototype.hasOwnProperty,ed=Ce.unstable_scheduleCallback,fu=Ce.unstable_cancelCallback,_y=Ce.unstable_shouldYield,Ly=Ce.unstable_requestPaint,yn=Ce.unstable_now,Vy=Ce.unstable_getCurrentPriorityLevel,Km=Ce.unstable_ImmediatePriority,Fm=Ce.unstable_UserBlockingPriority,Ho=Ce.unstable_NormalPriority,Uy=Ce.unstable_LowPriority,Jm=Ce.unstable_IdlePriority,Iy=Ce.log,qy=Ce.unstable_setDisableYieldValue,ui=null,xn=null;function qt(e){if(typeof Iy=="function"&&qy(e),xn&&typeof xn.setStrictMode=="function")try{xn.setStrictMode(ui,e)}catch{}}var wn=Math.clz32?Math.clz32:Zy,Gy=Math.log,Yy=Math.LN2;function Zy(e){return e>>>=0,e===0?32:31-(Gy(e)/Yy|0)|0}var Xi=256,Ki=262144,Fi=4194304;function Ta(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ss(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var l=0,r=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~r,a!==0?l=Ta(a):(i&=o,i!==0?l=Ta(i):t||(t=o&~e,t!==0&&(l=Ta(t))))):(o=a&~r,o!==0?l=Ta(o):i!==0?l=Ta(i):t||(t=a&~e,t!==0&&(l=Ta(t)))),l===0?0:n!==0&&n!==l&&(n&r)===0&&(r=l&-l,t=n&-n,r>=t||r===32&&(t&4194048)!==0)?n:l}function ci(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function $m(e,n){(n&8)!==0&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-wn(t),l=1<<a;n|=e[a],t&=~l}return n}function Qy(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pm(){var e=Fi;return Fi<<=1,(Fi&62914560)===0&&(Fi=4194304),e}function mu(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function di(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Xy(e,n,t,a,l,r){var i=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var o=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(t=i&~t;0<t;){var d=31-wn(t),v=1<<d;o[d]=0,s[d]=-1;var p=u[d];if(p!==null)for(u[d]=null,d=0;d<p.length;d++){var h=p[d];h!==null&&(h.lane&=-536870913)}t&=~v}a!==0&&Wm(e,a,0),r!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=r&~(i&~n))}function Wm(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-wn(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function eg(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-wn(t),l=1<<a;l&n|e[a]&n&&(e[a]|=n),t&=~l}}function ng(e,n){var t=n&-n;return t=(t&42)!==0?1:nd(t),(t&(e.suspendedLanes|n))!==0?0:t}function nd(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function td(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function tg(){var e=Q.p;return e!==0?e:(e=window.event,e===void 0?32:_v(e.type))}function of(e,n){var t=Q.p;try{return Q.p=e,n()}finally{Q.p=t}}var St=Math.random().toString(36).slice(2),je="__reactFiber$"+St,dn="__reactProps$"+St,$l="__reactContainer$"+St,sf="__reactEvents$"+St,Ky="__reactListeners$"+St,Fy="__reactHandles$"+St,uf="__reactResources$"+St,pi="__reactMarker$"+St,_o="__reactLoad$"+St;function us(e){delete e[je],delete e[dn],delete e[Ky],delete e[Fy]}function ka(e){var n;if(n=e[je])return n;for(var t=e.parentNode;t;){if(n=t[$l]||t[je]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=km(e);e!==null;){if(t=e[je])return t;e=km(e)}return n}e=t,t=e.parentNode}return null}function Pl(e){if(e=e[je]||e[$l]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Dr(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(N(33))}function Rl(e){var n=e[uf];return n||(n=e[uf]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ze(e){e[pi]=!0}function ag(e){e[_o]=void 0}var lg=new Set,rg={};function qa(e,n){Vl(e,n),Vl(e+"Capture",n)}function Vl(e,n){for(rg[e]=n,e=0;e<n.length;e++)lg.add(n[e])}var Jy=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),cf={},df={};function $y(e){return $u.call(df,e)?!0:$u.call(cf,e)?!1:Jy.test(e)?df[e]=!0:(cf[e]=!0,!1)}var Y=!1;function pf(){var e=Y;return Y=!1,e}function mo(e,n,t){if($y(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Ji(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function pt(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function gn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ig(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Py(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,r=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(i){t=""+i,r.call(this,i)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(i){t=""+i},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Pu(e){if(!e._valueTracker){var n=ig(e)?"checked":"value";e._valueTracker=Py(e,n,""+e[n])}}function og(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=ig(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Wy=/[\n"\\]/g;function Dn(e){return e.replace(Wy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wu(e,n,t,a,l,r,i,o){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),n!=null?i==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+gn(n)):e.value!==""+gn(n)&&(e.value=""+gn(n)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),n!=null?i==="number"&&e.value==n?gu(e,gn(e.value)):gu(e,gn(n)):t!=null?gu(e,gn(t)):a!=null&&e.removeAttribute("value"),l==null&&r!=null&&(e.defaultChecked=!!r),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+gn(o):e.removeAttribute("name")}function sg(e,n,t,a,l,r,i,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),n!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||n!=null)){Pu(e);return}t=t!=null?""+gn(t):"",n=n!=null?""+gn(n):t,o||n===e.value||(e.value=n),e.defaultValue=n}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),Pu(e)}function gu(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function El(e,n,t,a){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&a&&(e[t].defaultSelected=!0)}else{for(t=""+gn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function ug(e,n,t){if(n!=null&&(n=""+gn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+gn(t):""}function cg(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(N(92));if(Er(a)){if(1<a.length)throw Error(N(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=gn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Pu(e)}function Ul(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var ex=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ff(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||ex.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function dg(e,n,t){if(n!=null&&typeof n!="object")throw Error(N(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Y=!0);for(var l in n)a=n[l],n.hasOwnProperty(l)&&t[l]!==a&&(ff(e,l,a),Y=!0)}else for(var r in n)n.hasOwnProperty(r)&&ff(e,r,n[r])}function ad(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),tx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function go(e){return tx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function tt(){}var ec=null;function ld(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var yl=null,Dl=null;function mf(e){var n=Pl(e);if(n&&(e=n.stateNode)){var t=e[dn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Wu(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Dn(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var l=a[dn]||null;if(!l)throw Error(N(90));Wu(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&og(a)}break e;case"textarea":ug(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&El(e,!!t.multiple,n,!1)}}}var hu=!1;function pg(e,n,t){if(hu)return e(n,t);hu=!0;try{var a=e(n);return a}finally{if(hu=!1,(yl!==null||Dl!==null)&&(Ts(),yl&&(n=yl,e=Dl,Dl=yl=null,mf(n),e)))for(n=0;n<e.length;n++)mf(e[n])}}function Xr(e,n){var t=e.stateNode;if(t===null)return null;var a=t[dn]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(N(231,n,typeof t));return t}var bt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nc=!1;if(bt)try{cl={},Object.defineProperty(cl,"passive",{get:function(){nc=!0}}),window.addEventListener("test",cl,cl),window.removeEventListener("test",cl,cl)}catch{nc=!1}var cl,Gt=null,rd=null,ho=null;function fg(){if(ho)return ho;var e,n=rd,t=n.length,a,l="value"in Gt?Gt.value:Gt.textContent,r=l.length;for(e=0;e<t&&n[e]===l[e];e++);var i=t-e;for(a=1;a<=i&&n[t-a]===l[r-a];a++);return ho=l.slice(e,1<a?1-a:void 0)}function vo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function $i(){return!0}function gf(){return!1}function Pe(e){function n(t,a,l,r,i){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=r,this.target=i,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?$i:gf,this.isPropagationStopped=gf,this}return te(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=$i)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=$i)},persist:function(){},isPersistent:$i}),n}var ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cs=Pe(ua),fi=te({},ua,{view:0,detail:0}),ax=Pe(fi),vu,bu,Tr,ds=te({},fi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:id,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tr&&(Tr&&e.type==="mousemove"?(vu=e.screenX-Tr.screenX,bu=e.screenY-Tr.screenY):bu=vu=0,Tr=e),vu)},movementY:function(e){return"movementY"in e?e.movementY:bu}}),hf=Pe(ds),lx=te({},ds,{dataTransfer:0}),rx=Pe(lx),ix=te({},fi,{relatedTarget:0}),yu=Pe(ix),ox=te({},ua,{animationName:0,elapsedTime:0,pseudoElement:0}),sx=Pe(ox),ux=te({},ua,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),cx=Pe(ux),dx=te({},ua,{data:0}),vf=Pe(dx),px={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},fx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=mx[e])?!!n[e]:!1}function id(){return gx}var hx=te({},fi,{key:function(e){if(e.key){var n=px[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=vo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?fx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:id,charCode:function(e){return e.type==="keypress"?vo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?vo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vx=Pe(hx),bx=te({},ds,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),bf=Pe(bx),yx=te({},ua,{submitter:0}),xx=Pe(yx),wx=te({},fi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:id}),Nx=Pe(wx),Tx=te({},ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),Sx=Pe(Tx),Cx=te({},ds,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),kx=Pe(Cx),Ax=te({},ua,{newState:0,oldState:0,source:0}),Rx=Pe(Ax),Ex=[9,13,27,32],od=bt&&"CompositionEvent"in window,Br=null;bt&&"documentMode"in document&&(Br=document.documentMode);var Dx=bt&&"TextEvent"in window&&!Br,mg=bt&&(!od||Br&&8<Br&&11>=Br),yf=" ",xf=!1;function gg(e,n){switch(e){case"keyup":return Ex.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var xl=!1;function zx(e,n){switch(e){case"compositionend":return hg(n);case"keypress":return n.which!==32?null:(xf=!0,yf);case"textInput":return e=n.data,e===yf&&xf?null:e;default:return null}}function Mx(e,n){if(xl)return e==="compositionend"||!od&&gg(e,n)?(e=fg(),ho=rd=Gt=null,xl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return mg&&n.locale!=="ko"?null:n.data;default:return null}}var Bx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wf(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Bx[e.type]:n==="textarea"}function vg(e,n,t,a){yl?Dl?Dl.push(a):Dl=[a]:yl=a,n=rs(n,"onChange"),0<n.length&&(t=new cs("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Or=null,Kr=null;function Ox(e){pv(e,0)}function ps(e){var n=Dr(e);if(og(n))return e}function Nf(e,n){if(e==="change")return n}var bg=!1;bt&&(bt?(Wi="oninput"in document,Wi||(xu=document.createElement("div"),xu.setAttribute("oninput","return;"),Wi=typeof xu.oninput=="function"),Pi=Wi):Pi=!1,bg=Pi&&(!document.documentMode||9<document.documentMode));var Pi,Wi,xu;function Tf(){Or&&(Or.detachEvent("onpropertychange",yg),Kr=Or=null)}function yg(e){if(e.propertyName==="value"&&ps(Kr)){var n=[];vg(n,Kr,e,ld(e)),pg(Ox,n)}}function jx(e,n,t){e==="focusin"?(Tf(),Or=n,Kr=t,Or.attachEvent("onpropertychange",yg)):e==="focusout"&&Tf()}function Hx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ps(Kr)}function _x(e,n){if(e==="click")return ps(n)}function Lx(e,n){if(e==="input"||e==="change")return ps(n)}function Vx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Tn=typeof Object.is=="function"?Object.is:Vx;function Fr(e,n){if(Tn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!$u.call(n,l)||!Tn(e[l],n[l]))return!1}return!0}function tc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Sf(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Cf(e,n){var t=Sf(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Sf(t)}}function xg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?xg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function wg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=tc(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=tc(e.document)}return n}function sd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Ux=bt&&"documentMode"in document&&11>=document.documentMode,wl=null,ac=null,jr=null,lc=!1;function kf(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;lc||wl==null||wl!==tc(a)||(a=wl,"selectionStart"in a&&sd(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),jr&&Fr(jr,a)||(jr=a,a=rs(ac,"onSelect"),0<a.length&&(n=new cs("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=wl)))}function wa(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Nl={animationend:wa("Animation","AnimationEnd"),animationiteration:wa("Animation","AnimationIteration"),animationstart:wa("Animation","AnimationStart"),transitionrun:wa("Transition","TransitionRun"),transitionstart:wa("Transition","TransitionStart"),transitioncancel:wa("Transition","TransitionCancel"),transitionend:wa("Transition","TransitionEnd")},wu={},Ng={};bt&&(Ng=document.createElement("div").style,"AnimationEvent"in window||(delete Nl.animationend.animation,delete Nl.animationiteration.animation,delete Nl.animationstart.animation),"TransitionEvent"in window||delete Nl.transitionend.transition);function Ga(e){if(wu[e])return wu[e];if(!Nl[e])return e;var n=Nl[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ng)return wu[e]=n[t];return e}var Tg=Ga("animationend"),Sg=Ga("animationiteration"),Cg=Ga("animationstart"),Ix=Ga("transitionrun"),qx=Ga("transitionstart"),Gx=Ga("transitioncancel"),kg=Ga("transitionend"),Ag=new Map,rc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rc.push("scrollEnd");function Gn(e,n){Ag.set(e,n),qa(n,[e])}var Yx=0;function yt(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=qn.identifierPrefix;var t=Yx++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Af(e){if(e==null||typeof e=="string")return e;var n=null,t=_l;if(t!==null)for(var a=0;a<t.length;a++){var l=e[t[a]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??e.default}function Ct(e,n){return e=Af(e),n=Af(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Lo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},An=[],Tl=0,ud=0;function fs(){for(var e=Tl,n=ud=Tl=0;n<e;){var t=An[n];An[n++]=null;var a=An[n];An[n++]=null;var l=An[n];An[n++]=null;var r=An[n];if(An[n++]=null,a!==null&&l!==null){var i=a.pending;i===null?l.next=l:(l.next=i.next,i.next=l),a.pending=l}r!==0&&Rg(t,l,r)}}function ms(e,n,t,a){An[Tl++]=e,An[Tl++]=n,An[Tl++]=t,An[Tl++]=a,ud|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function cd(e,n,t,a){return ms(e,n,t,a),Vo(e)}function Ya(e,n){return ms(e,null,null,n),Vo(e)}function Rg(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var l=!1,r=e.return;r!==null;)r.childLanes|=t,a=r.alternate,a!==null&&(a.childLanes|=t),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(l=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,l&&n!==null&&(l=31-wn(t),e=r.hiddenUpdates,a=e[l],a===null?e[l]=[n]:a.push(n),n.lane=t|536870912),r):null}function Vo(e){if(50<Zr)throw Zr=0,Ao=null,Error(N(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Sl={};function Zx(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function sn(e,n,t,a){return new Zx(e,n,t,a)}function dd(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ht(e,n){var t=e.alternate;return t===null?(t=sn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Eg(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function bo(e,n,t,a,l,r){var i=0;if(a=e,typeof a=="function")dd(a)&&(i=1);else if(typeof a=="string")i=v1(e,t,rt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Qu:return e=sn(31,t,n,l),e.elementType=Qu,e.lanes=r,e;case vl:return Ea(t.children,l,r,n);case Qm:i=8,l|=24;break;case Gu:return e=sn(12,t,n,l|2),e.elementType=Gu,e.lanes=r,e;case Yu:return e=sn(13,t,n,l),e.elementType=Yu,e.lanes=r,e;case Zu:return e=sn(19,t,n,l),e.elementType=Zu,e.lanes=r,e;case My:case Xu:return e=l|32,e=sn(30,t,n,e),e.elementType=Xu,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case nt:i=10;break e;case Xm:i=9;break e;case Pc:i=11;break e;case Wc:i=14;break e;case Vt:i=16,a=null;break e}i=29,t=Error(N(130,e===null?"null":typeof e,"")),a=null}return n=sn(i,t,n,l),n.elementType=e,n.type=a,n.lanes=r,n}function Ea(e,n,t,a){return e=sn(7,e,a,n),e.lanes=t,e}function Nu(e,n,t){return e=sn(6,e,null,n),e.lanes=t,e}function Dg(e){var n=sn(18,null,null,0);return n.stateNode=e,n}function Tu(e,n,t){return n=sn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Rf=new WeakMap;function zn(e,n){if(typeof e=="object"&&e!==null){var t=Rf.get(e);return t!==void 0?t:(n={value:e,source:n,stack:rf(n)},Rf.set(e,n),n)}return{value:e,source:n,stack:rf(n)}}var Cl=[],kl=0,Uo=null,Jr=0,Rn=[],En=0,la=null,at=1,lt="";function mt(e,n){Cl[kl++]=Jr,Cl[kl++]=Uo,Uo=e,Jr=n}function zg(e,n,t){Rn[En++]=at,Rn[En++]=lt,Rn[En++]=la,la=e;var a=at;e=lt;var l=32-wn(a)-1;a&=~(1<<l),t+=1;var r=32-wn(n)+l;if(30<r){var i=l-l%5;r=(a&(1<<i)-1).toString(32),a>>=i,l-=i,at=1<<32-wn(n)+l|t<<l|a,lt=r+e}else at=1<<r|t<<l|a,lt=e}function gs(e){e.return!==null&&(mt(e,1),zg(e,1,0))}function pd(e){for(;e===Uo;)Uo=Cl[--kl],Cl[kl]=null,Jr=Cl[--kl],Cl[kl]=null;for(;e===la;)la=Rn[--En],Rn[En]=null,lt=Rn[--En],Rn[En]=null,at=Rn[--En],Rn[En]=null}function Mg(e,n){Rn[En++]=at,Rn[En++]=lt,Rn[En++]=la,at=n.id,lt=n.overflow,la=e}var Me=null,re=null,V=!1,Ft=null,Mn=!1,ic=Error(N(519));function ra(e){var n=Error(N(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw $r(zn(n,e)),ic}function Ef(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[je]=e,n[dn]=a,t){case"dialog":U("cancel",n),U("close",n);break;case"iframe":case"object":case"embed":U("load",n);break;case"video":case"audio":for(t=0;t<ni.length;t++)U(ni[t],n);break;case"source":U("error",n);break;case"img":case"image":case"link":U("error",n),U("load",n);break;case"details":U("toggle",n);break;case"input":U("invalid",n),sg(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":U("invalid",n);break;case"textarea":U("invalid",n),cg(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||mv(n.textContent,t)?(a.popover!=null&&(U("beforetoggle",n),U("toggle",n)),a.onScroll!=null&&U("scroll",n),a.onScrollEnd!=null&&U("scrollend",n),a.onClick!=null&&(n.onclick=tt),n=!0):n=!1,n||ra(e,!0)}function Io(e){for(Me=e.return;Me;)switch(Me.tag){case 5:case 31:case 13:Mn=!1;return;case 27:case 3:Mn=!0;return;default:Me=Me.return}}function dl(e){if(e!==Me)return!1;if(!V)return Io(e),V=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Yc(e.type,e.memoizedProps)),t=!t),t&&re&&ra(e),Io(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));re=Cm(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));re=Cm(e)}else n===27?(n=re,ca(e.type)?(e=Kc,Kc=null,re=e):re=n):re=Me?Bn(e.stateNode.nextSibling):null;return!0}function Ba(){re=Me=null,V=!1}function Su(){var e=Ft;return e!==null&&(rn===null?rn=e:rn.push.apply(rn,e),Ft=null),e}function $r(e){Ft===null?Ft=[e]:Ft.push(e)}var oc=st(null),Za=null,gt=null;function Yt(e,n,t){ie(oc,n._currentValue),n._currentValue=t}function vt(e){e._currentValue=oc.current,_e(oc)}function yo(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function sc(e,n,t,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var r=l.dependencies;if(r!==null){var i=l.child;r=r.firstContext;e:for(;r!==null;){var o=r;r=l;for(var s=0;s<n.length;s++)if(o.context===n[s]){r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),yo(r.return,t,e),a||(i=null);break e}r=o.next}}else if(l.tag===18){if(i=l.return,i===null)throw Error(N(341));i.lanes|=t,r=i.alternate,r!==null&&(r.lanes|=t),yo(i,t,e),i=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=t,i=l.alternate,i!==null&&(i.lanes|=t),yo(l.return,t,e),i=l.child,i=i!==null?i.sibling:null):i=l.child;if(i!==null)i.return=l;else for(i=l;i!==null;){if(i===e){i=null;break}if(l=i.sibling,l!==null){l.return=i.return,i=l;break}i=i.return}l=i}}function Oa(e,n,t,a){e=null;for(var l=n,r=!1;l!==null;){if(!r){if((l.flags&524288)!==0)r=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var i=l.alternate;if(i===null)throw Error(N(387));if(i=i.memoizedProps,i!==null){var o=l.type;Tn(l.pendingProps.value,i.value)||(e!==null?e.push(o):e=[o])}}else if(l===Bo.current){if(i=l.alternate,i===null)throw Error(N(387));i.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Kl):e=[Kl])}l=l.return}return e!==null&&sc(n,e,t,a),n.flags|=262144,e!==null}function qo(e){for(e=e.firstContext;e!==null;){if(!Tn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ja(e){Za=e,gt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function He(e){return Bg(Za,e)}function eo(e,n){return Za===null&&ja(e),Bg(e,n)}function Bg(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},gt===null){if(e===null)throw Error(N(308));gt=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else gt=gt.next=n;return t}var Qx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},Xx=Ce.unstable_scheduleCallback,Kx=Ce.unstable_NormalPriority,ye={$$typeof:nt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fd(){return{controller:new Qx,data:new Map,refCount:0}}function mi(e){e.refCount--,e.refCount===0&&Xx(Kx,function(){e.controller.abort()})}function Df(e,n){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var zr=null;function Fx(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Hr=null,uc=0,Ha=0,zl=null;function Jx(e,n){if(Hr===null){var t=Hr=[];uc=0,Ha=Id(),zl={status:"pending",value:void 0,then:function(a){t.push(a)}}}return uc++,n.then(zf,zf),n}function zf(){if(--uc===0&&(zr=null,Hr!==null)){zl!==null&&(zl.status="fulfilled");var e=Hr;Hr=null,Ha=0,zl=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function $x(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var l=0;l<t.length;l++)(0,t[l])(n)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var Mf=B.S;B.S=function(e,n){if($h=yn(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Jx(e,n),zr!==null)for(var t=Zl;t!==null;)Df(t,zr),t=t.next;if(t=e.types,t!==null){for(var a=Zl;a!==null;)Df(a,t),a=a.next;if(Ha!==0){a=zr,a===null&&(a=zr=[]);for(var l=0;l<t.length;l++){var r=t[l];a.indexOf(r)===-1&&a.push(r)}}}Mf!==null&&Mf(e,n)};var Da=st(null);function md(){var e=Da.current;return e!==null?e:ne.pooledCache}function xo(e,n){n===null?ie(Da,Da.current):ie(Da,n.pool)}function Og(){var e=md();return e===null?null:{parent:ye._currentValue,pool:e}}var Wl=Error(N(460)),gd=Error(N(474)),hs=Error(N(542)),Go={then:function(){}};function Bf(e){return e=e.status,e==="fulfilled"||e==="rejected"}function jg(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(tt,tt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,jf(e),e===void 0&&!("reason"in n)?Error(N(600)):e;default:if(typeof n.status=="string")n.then(tt,tt);else{if(e=ne,e!==null&&100<e.shellSuspendCounter)throw Error(N(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=a}},function(a){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,jf(e),e}throw za=n,Wl}}function Sa(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(za=t,Wl):t}}var za=null;function Of(){if(za===null)throw Error(N(459));var e=za;return za=null,e}function jf(e){if(e===Wl||e===hs)throw Error(N(483))}var Ml=null,Pr=0;function no(e){var n=Pr;return Pr+=1,Ml===null&&(Ml=[]),jg(Ml,e,n)}function Ht(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function to(e,n){throw n.$$typeof===zy?Error(N(525)):(e=Object.prototype.toString.call(n),Error(N(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Hg(e){function n(g,m){if(e){var b=g.deletions;b===null?(g.deletions=[m],g.flags|=16):b.push(m)}}function t(g,m){if(!e)return null;for(;m!==null;)n(g,m),m=m.sibling;return null}function a(g){for(var m=new Map;g!==null;)g.key===null?m.set(g.index,g):m.set(g.key,g),g=g.sibling;return m}function l(g,m){return g=ht(g,m),g.index=0,g.sibling=null,g}function r(g,m,b){return g.index=b,e?(b=g.alternate,b!==null?(b=b.index,b<m?(g.flags|=2,m):b):(g.flags|=134217730,m)):(g.flags|=1048576,m)}function i(g){return e&&g.alternate===null&&(g.flags|=134217730),g}function o(g,m,b,y){return m===null||m.tag!==6?(m=Nu(b,g.mode,y),m.return=g,m):(m=l(m,b),m.return=g,m)}function s(g,m,b,y){var T=b.type;return T===vl?(g=d(g,m,b.props.children,y,b.key),Ht(g,b),g):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Vt&&Sa(T)===m.type)?(m=l(m,b.props),Ht(m,b),m.return=g,m):(m=bo(b.type,b.key,b.props,null,g.mode,y),Ht(m,b),m.return=g,m)}function u(g,m,b,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==b.containerInfo||m.stateNode.implementation!==b.implementation?(m=Tu(b,g.mode,y),m.return=g,m):(m=l(m,b.children||[]),m.return=g,m)}function d(g,m,b,y,T){return m===null||m.tag!==7?(m=Ea(b,g.mode,y,T),m.return=g,m):(m=l(m,b),m.return=g,m)}function v(g,m,b){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Nu(""+m,g.mode,b),m.return=g,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Qi:return b=bo(m.type,m.key,m.props,null,g.mode,b),Ht(b,m),b.return=g,b;case Rr:return m=Tu(m,g.mode,b),m.return=g,m;case Vt:return m=Sa(m),v(g,m,b)}if(Er(m)||Nr(m))return m=Ea(m,g.mode,b,null),m.return=g,m;if(typeof m.then=="function")return v(g,no(m),b);if(m.$$typeof===nt)return v(g,eo(g,m),b);to(g,m)}return null}function p(g,m,b,y){var T=m!==null?m.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return T!==null?null:o(g,m,""+b,y);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Qi:return b.key===T?s(g,m,b,y):null;case Rr:return b.key===T?u(g,m,b,y):null;case Vt:return b=Sa(b),p(g,m,b,y)}if(Er(b)||Nr(b))return T!==null?null:d(g,m,b,y,null);if(typeof b.then=="function")return p(g,m,no(b),y);if(b.$$typeof===nt)return p(g,m,eo(g,b),y);to(g,b)}return null}function h(g,m,b,y,T){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return g=g.get(b)||null,o(m,g,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Qi:return g=g.get(y.key===null?b:y.key)||null,s(m,g,y,T);case Rr:return g=g.get(y.key===null?b:y.key)||null,u(m,g,y,T);case Vt:return y=Sa(y),h(g,m,b,y,T)}if(Er(y)||Nr(y))return g=g.get(b)||null,d(m,g,y,T,null);if(typeof y.then=="function")return h(g,m,b,no(y),T);if(y.$$typeof===nt)return h(g,m,b,eo(m,y),T);to(m,y)}return null}function x(g,m,b,y){for(var T=null,D=null,S=m,A=m=0,H=null;S!==null&&A<b.length;A++){S.index>A?(H=S,S=null):H=S.sibling;var z=p(g,S,b[A],y);if(z===null){S===null&&(S=H);break}e&&S&&z.alternate===null&&n(g,S),m=r(z,m,A),D===null?T=z:D.sibling=z,D=z,S=H}if(A===b.length)return t(g,S),V&&mt(g,A),T;if(S===null){for(;A<b.length;A++)S=v(g,b[A],y),S!==null&&(m=r(S,m,A),D===null?T=S:D.sibling=S,D=S);return V&&mt(g,A),T}for(S=a(S);A<b.length;A++)H=h(S,g,A,b[A],y),H!==null&&(e&&(z=H.alternate,z!==null&&S.delete(z.key===null?A:z.key)),m=r(H,m,A),D===null?T=H:D.sibling=H,D=H);return e&&S.forEach(function(q){return n(g,q)}),V&&mt(g,A),T}function w(g,m,b,y){if(b==null)throw Error(N(151));for(var T=null,D=null,S=m,A=m=0,H=null,z=b.next();S!==null&&!z.done;A++,z=b.next()){S.index>A?(H=S,S=null):H=S.sibling;var q=p(g,S,z.value,y);if(q===null){S===null&&(S=H);break}e&&S&&q.alternate===null&&n(g,S),m=r(q,m,A),D===null?T=q:D.sibling=q,D=q,S=H}if(z.done)return t(g,S),V&&mt(g,A),T;if(S===null){for(;!z.done;A++,z=b.next())z=v(g,z.value,y),z!==null&&(m=r(z,m,A),D===null?T=z:D.sibling=z,D=z);return V&&mt(g,A),T}for(S=a(S);!z.done;A++,z=b.next())z=h(S,g,A,z.value,y),z!==null&&(e&&(H=z.alternate,H!==null&&S.delete(H.key===null?A:H.key)),m=r(z,m,A),D===null?T=z:D.sibling=z,D=z);return e&&S.forEach(function(an){return n(g,an)}),V&&mt(g,A),T}function k(g,m,b,y){if(typeof b=="object"&&b!==null&&b.type===vl&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Qi:e:{for(var T=b.key;m!==null;){if(m.key===T){if(T=b.type,T===vl){if(m.tag===7){t(g,m.sibling),y=l(m,b.props.children),Ht(y,b),y.return=g,g=y;break e}}else if(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Vt&&Sa(T)===m.type){t(g,m.sibling),y=l(m,b.props),Ht(y,b),y.return=g,g=y;break e}t(g,m);break}else n(g,m);m=m.sibling}b.type===vl?(y=Ea(b.props.children,g.mode,y,b.key),Ht(y,b),y.return=g,g=y):(y=bo(b.type,b.key,b.props,null,g.mode,y),Ht(y,b),y.return=g,g=y)}return i(g);case Rr:e:{for(T=b.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===b.containerInfo&&m.stateNode.implementation===b.implementation){t(g,m.sibling),y=l(m,b.children||[]),y.return=g,g=y;break e}else{t(g,m);break}else n(g,m);m=m.sibling}y=Tu(b,g.mode,y),y.return=g,g=y}return i(g);case Vt:return b=Sa(b),k(g,m,b,y)}if(Er(b))return x(g,m,b,y);if(Nr(b)){if(T=Nr(b),typeof T!="function")throw Error(N(150));return b=T.call(b),w(g,m,b,y)}if(typeof b.then=="function")return k(g,m,no(b),y);if(b.$$typeof===nt)return k(g,m,eo(g,b),y);to(g,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,m!==null&&m.tag===6?(t(g,m.sibling),y=l(m,b),y.return=g,g=y):(t(g,m),y=Nu(b,g.mode,y),y.return=g,g=y),i(g)):t(g,m)}return function(g,m,b,y){try{Pr=0;var T=k(g,m,b,y);return Ml=null,T}catch(S){if(S===Wl||S===hs)throw S;var D=sn(29,S,null,g.mode);return D.lanes=y,D.return=g,D}}}var _a=Hg(!0),_g=Hg(!1),Ut=!1;function hd(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Jt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function $t(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(Z&2)!==0){var l=a.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),a.pending=n,n=Vo(e),Rg(e,null,t),n}return ms(e,a,n,t),Vo(e)}function _r(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,eg(e,t)}}function Cu(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var i={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?l=r=i:r=r.next=i,t=t.next}while(t!==null);r===null?l=r=n:r=r.next=n}else l=r=n;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var dc=!1;function Lr(){if(dc){var e=zl;if(e!==null)throw e}}function Vr(e,n,t,a){dc=!1;var l=e.updateQueue;Ut=!1;var r=l.firstBaseUpdate,i=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var s=o,u=s.next;s.next=null,i===null?r=u:i.next=u,i=s;var d=e.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==i&&(o===null?d.firstBaseUpdate=u:o.next=u,d.lastBaseUpdate=s))}if(r!==null){var v=l.baseState;i=0,d=u=s=null,o=r;do{var p=o.lane&-536870913,h=p!==o.lane;if(h?(G&p)===p:(a&p)===p){p!==0&&p===Ha&&(dc=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=e,w=o;p=n;var k=t;switch(w.tag){case 1:if(x=w.payload,typeof x=="function"){v=x.call(k,v,p);break e}v=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=w.payload,p=typeof x=="function"?x.call(k,v,p):x,p==null)break e;v=te({},v,p);break e;case 2:Ut=!0}}p=o.callback,p!==null&&(e.flags|=64,h&&(e.flags|=8192),h=l.callbacks,h===null?l.callbacks=[p]:h.push(p))}else h={lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=h,s=v):d=d.next=h,i|=p;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;h=o,o=h.next,h.next=null,l.lastBaseUpdate=h,l.shared.pending=null}}while(!0);d===null&&(s=v),l.baseState=s,l.firstBaseUpdate=u,l.lastBaseUpdate=d,r===null&&(l.shared.lanes=0),sa|=i,e.lanes=i,e.memoizedState=v}}function Lg(e,n){if(typeof e!="function")throw Error(N(191,e));e.call(n)}function Vg(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Lg(t[e],n)}var ia=st(null),Yo=st(0);function Hf(e,n){e=Tt,ie(Yo,e),ie(ia,n),Tt=e|n.baseLanes}function pc(){ie(Yo,Tt),ie(ia,ia.current)}function vd(){Tt=Yo.current,_e(ia),_e(Yo)}var Ue=st(null),Ge=null;function Pt(e){var n=e.alternate;ie(Le,Le.current&1),ie(Ue,e),Ge===null&&(n===null||ia.current!==null||n.memoizedState!==null)&&(Ge=e)}function fc(e){ie(Le,Le.current),ie(Ue,e),Ge===null&&(Ge=e)}function Ug(e){e.tag===22?(ie(Le,Le.current),ie(Ue,e),Ge===null&&(Ge=e)):Wt()}function Wt(){ie(Le,Le.current),ie(Ue,Ue.current)}function hn(e){_e(Ue),Ge===e&&(Ge=null),_e(Le)}var Le=st(0);function Wr(e,n){ie(Ue,Ue.current),ie(Le,n)}function bd(e){_e(Le),_e(Ue),Ge===e&&(Ge=null)}function Zo(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Xc(t)||Zd(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xt=0,_=null,ee=null,be=null,Qo=!1,Bl=!1,La=!1,Xo=0,ei=0,Ol=null,Px=0;function pe(){throw Error(N(321))}function yd(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Tn(e[t],n[t]))return!1;return!0}function xd(e,n,t,a,l,r){return xt=r,_=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,B.H=e===null||e.memoizedState===null?vh:bh,La=!1,r=t(a,l),La=!1,Bl&&(r=qg(n,t,a,l)),Ig(e),r}function Ig(e){B.H=Ko;var n=ee!==null&&ee.next!==null;if(xt=0,be=ee=_=null,Qo=!1,ei=0,Ol=null,n)throw Error(N(300));e===null||xe||(e=e.dependencies,e!==null&&qo(e)&&(xe=!0))}function qg(e,n,t,a){_=e;var l=0;do{if(Bl&&(Ol=null),ei=0,Bl=!1,25<=l)throw Error(N(301));if(l+=1,be=ee=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}B.H=i0,r=n(t,a)}while(Bl);return r}function Wx(){var e=B.H,n=e.useState()[0];return n=typeof n.then=="function"?gi(n):n,e=e.useState()[0],(ee!==null?ee.memoizedState:null)!==e&&(_.flags|=1024),n}function wd(){var e=Xo!==0;return Xo=0,e}function Nd(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function Td(e){if(Qo){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Qo=!1}xt=0,be=ee=_=null,Bl=!1,ei=Xo=0,Ol=null}function $e(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return be===null?_.memoizedState=be=e:be=be.next=e,be}function ge(){if(ee===null){var e=_.alternate;e=e!==null?e.memoizedState:null}else e=ee.next;var n=be===null?_.memoizedState:be.next;if(n!==null)be=n,ee=e;else{if(e===null)throw _.alternate===null?Error(N(467)):Error(N(310));ee=e,e={memoizedState:ee.memoizedState,baseState:ee.baseState,baseQueue:ee.baseQueue,queue:ee.queue,next:null},be===null?_.memoizedState=be=e:be=be.next=e}return be}function vs(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gi(e){var n=ei;return ei+=1,Ol===null&&(Ol=[]),e=jg(Ol,e,n),n=_,(be===null?n.memoizedState:be.next)===null&&(n=n.alternate,B.H=n===null||n.memoizedState===null?vh:bh),e}function bs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return gi(e);if(e.$$typeof===Oy)return;if(e.$$typeof===nt)return He(e)}throw Error(N(438,String(e)))}function Sd(e){var n=null,t=_.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=_.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=vs(),_.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=By;return n.index++,t}function wt(e,n){return typeof n=="function"?n(e):n}function wo(e){var n=ge();return Cd(n,ee,e)}function Cd(e,n,t){var a=e.queue;if(a===null)throw Error(N(311));a.lastRenderedReducer=t;var l=e.baseQueue,r=a.pending;if(r!==null){if(l!==null){var i=l.next;l.next=r.next,r.next=i}n.baseQueue=l=r,a.pending=null}if(r=e.baseState,l===null)e.memoizedState=r;else{n=l.next;var o=i=null,s=null,u=n,d=!1;do{var v=u.lane&-536870913;if(v!==u.lane?(G&v)===v:(xt&v)===v){var p=u.revertLane;if(p===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),v===Ha&&(d=!0);else if((xt&p)===p){u=u.next,p===Ha&&(d=!0);continue}else v={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=v,i=r):s=s.next=v,_.lanes|=p,sa|=p;v=u.action,La&&t(r,v),r=u.hasEagerState?u.eagerState:t(r,v)}else p={lane:v,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},s===null?(o=s=p,i=r):s=s.next=p,_.lanes|=v,sa|=v;u=u.next}while(u!==null&&u!==n);if(s===null?i=r:s.next=o,!Tn(r,e.memoizedState)&&(xe=!0,d&&(t=zl,t!==null)))throw t;e.memoizedState=r,e.baseState=i,e.baseQueue=s,a.lastRenderedState=r}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function ku(e){var n=ge(),t=n.queue;if(t===null)throw Error(N(311));t.lastRenderedReducer=e;var a=t.dispatch,l=t.pending,r=n.memoizedState;if(l!==null){t.pending=null;var i=l=l.next;do r=e(r,i.action),i=i.next;while(i!==l);Tn(r,n.memoizedState)||(xe=!0),n.memoizedState=r,n.baseQueue===null&&(n.baseState=r),t.lastRenderedState=r}return[r,a]}function Gg(e,n,t){var a=_,l=ge(),r=V;if(r){if(t===void 0)throw Error(N(407));t=t()}else t=n();var i=!Tn((ee||l).memoizedState,t);if(i&&(l.memoizedState=t,xe=!0),l=l.queue,kd(Qg.bind(null,a,l,e),[e]),e=l.getSnapshot!==n||i||be!==null&&(be.memoizedState.tag&1)!==0,Il(e?9:8,{destroy:void 0},Zg.bind(null,a,l,t,n),null),e){if(a.flags|=2048,ne===null)throw Error(N(349));r||(xt&127)!==0||Yg(a,n,t)}return t}function Yg(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=_.updateQueue,n===null?(n=vs(),_.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Zg(e,n,t,a){n.value=t,n.getSnapshot=a,Xg(n)&&Kg(e)}function Qg(e,n,t){return t(function(){Xg(n)&&Kg(e)})}function Xg(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Tn(e,t)}catch{return!0}}function Kg(e){var n=Ya(e,2);n!==null&&un(n,e,2)}function mc(e){var n=$e();if(typeof e=="function"){var t=e;if(e=t(),La){qt(!0);try{t()}finally{qt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wt,lastRenderedState:e},n}function Fg(e,n,t,a){return e.baseState=t,Cd(e,ee,typeof a=="function"?a:wt)}function e0(e,n,t,a,l){if(xs(e))throw Error(N(485));if(e=n.action,e!==null){var r={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){r.listeners.push(i)}};B.T!==null?t(!0):r.isTransition=!1,a(r),t=n.pending,t===null?(r.next=n.pending=r,Jg(n,r)):(r.next=t.next,n.pending=t.next=r)}}function Jg(e,n){var t=n.action,a=n.payload,l=e.state;if(n.isTransition){var r=B.T,i={};i.types=r!==null?r.types:null,B.T=i;try{var o=t(l,a),s=B.S;s!==null&&s(i,o),_f(e,n,o)}catch(u){gc(e,n,u)}finally{r!==null&&i.types!==null&&(r.types=i.types),B.T=r}}else try{r=t(l,a),_f(e,n,r)}catch(u){gc(e,n,u)}}function _f(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Lf(e,n,a)},function(a){return gc(e,n,a)}):Lf(e,n,t)}function Lf(e,n,t){n.status="fulfilled",n.value=t,$g(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,Jg(e,t)))}function gc(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,$g(n),n=n.next;while(n!==a)}e.action=null}function $g(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Pg(e,n){return n}function Vf(e,n){if(V){var t=ne.formState;if(t!==null){e:{var a=_;if(V){if(re){n:{for(var l=re,r=Mn;l.nodeType!==8;){if(!r){l=null;break n}if(l=Bn(l.nextSibling),l===null){l=null;break n}}r=l.data,l=r==="F!"||r==="F"?l:null}if(l){re=Bn(l.nextSibling),a=l.data==="F!";break e}}ra(a)}a=!1}a&&(n=t[0])}}return t=$e(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pg,lastRenderedState:n},t.queue=a,t=mh.bind(null,_,a),a.dispatch=t,a=mc(!1),r=Dd.bind(null,_,!1,a.queue),a=$e(),l={state:n,dispatch:null,action:e,pending:null},a.queue=l,t=e0.bind(null,_,l,r,t),l.dispatch=t,a.memoizedState=e,[n,t,!1]}function Uf(e){var n=ge();return Wg(n,ee,e)}function Wg(e,n,t){if(n=Cd(e,n,Pg)[0],e=wo(wt)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=gi(n)}catch(i){throw i===Wl?hs:i}else a=n;n=ge();var l=n.queue,r=l.dispatch;return t!==n.memoizedState&&(_.flags|=2048,Il(9,{destroy:void 0},n0.bind(null,l,t),null)),[a,r,e]}function n0(e,n){e.action=n}function If(e){var n=ge(),t=ee;if(t!==null)return Wg(n,t,e);ge(),n=n.memoizedState,t=ge();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Il(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=_.updateQueue,n===null&&(n=vs(),_.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function eh(){return ge().memoizedState}function No(e,n,t,a){var l=$e();_.flags|=e,l.memoizedState=Il(1|n,{destroy:void 0},t,a===void 0?null:a)}function ys(e,n,t,a){var l=ge();a=a===void 0?null:a;var r=l.memoizedState.inst;ee!==null&&a!==null&&yd(a,ee.memoizedState.deps)?l.memoizedState=Il(n,r,t,a):(_.flags|=e,l.memoizedState=Il(1|n,r,t,a))}function qf(e,n){No(8390656,8,e,n)}function kd(e,n){ys(2048,8,e,n)}function t0(e){_.flags|=4;var n=_.updateQueue;if(n===null)n=vs(),_.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function nh(e){var n=ge().memoizedState;return t0({ref:n,nextImpl:e}),function(){if((Z&2)!==0)throw Error(N(440));return n.impl.apply(void 0,arguments)}}function th(e,n){return ys(4,2,e,n)}function ah(e,n){return ys(4,4,e,n)}function lh(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function rh(e,n,t){t=t!=null?t.concat([e]):null,ys(4,4,lh.bind(null,n,e),t)}function Ad(){}function ih(e,n){var t=ge();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&yd(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function oh(e,n){var t=ge();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&yd(n,a[1]))return a[0];if(a=e(),La){qt(!0);try{e()}finally{qt(!1)}}return t.memoizedState=[a,n],a}function Rd(e,n,t){return t===void 0||(xt&1073741824)!==0&&(G&261930)===0?e.memoizedState=n:(e.memoizedState=t,e=Wh(),_.lanes|=e,sa|=e,t)}function sh(e,n,t,a){return Tn(t,n)?t:ia.current!==null?(e=Rd(e,t,a),Tn(e,n)||(xe=!0),e):(xt&106)===0||(xt&1073741824)!==0&&(G&261930)===0?(xe=!0,e.memoizedState=t):(e=Wh(),_.lanes|=e,sa|=e,n)}function uh(e,n,t,a,l){var r=Q.p;Q.p=r!==0&&8>r?r:8;var i=B.T,o={};o.types=i!==null?i.types:null,B.T=o,Dd(e,!1,n,t);try{var s=l(),u=B.S;if(u!==null&&u(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var d=$x(s,a);Ur(e,n,d,Nn(e))}else Ur(e,n,a,Nn(e))}catch(v){Ur(e,n,{then:function(){},status:"rejected",reason:v},Nn())}finally{Q.p=r,i!==null&&o.types!==null&&(i.types=o.types),B.T=i}}function a0(){}function hc(e,n,t,a){if(e.tag!==5)throw Error(N(476));var l=ch(e).queue;uh(e,l,n,Ra,t===null?a0:function(){return dh(e),t(a)})}function ch(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Ra,baseState:Ra,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wt,lastRenderedState:Ra},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:wt,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function dh(e){var n=ch(e);n.next===null&&(n=e.alternate.memoizedState),Ur(e,n.next.queue,{},Nn())}function Ed(){return He(Kl)}function ph(){return ge().memoizedState}function fh(){return ge().memoizedState}function l0(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Nn();e=Jt(t);var a=$t(n,e,t);a!==null&&(un(a,n,t),_r(a,n,t)),n={cache:fd()},e.payload=n;return}n=n.return}}function r0(e,n,t){var a=Nn();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},xs(e)?gh(n,t):(t=cd(e,n,t,a),t!==null&&(un(t,e,a),hh(t,n,a)))}function mh(e,n,t){var a=Nn();Ur(e,n,t,a)}function Ur(e,n,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(xs(e))gh(n,l);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=n.lastRenderedReducer,r!==null))try{var i=n.lastRenderedState,o=r(i,t);if(l.hasEagerState=!0,l.eagerState=o,Tn(o,i))return ms(e,n,l,0),ne===null&&fs(),!1}catch{}if(t=cd(e,n,l,a),t!==null)return un(t,e,a),hh(t,n,a),!0}return!1}function Dd(e,n,t,a){if(a={lane:2,revertLane:Id(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xs(e)){if(n)throw Error(N(479))}else n=cd(e,t,a,2),n!==null&&un(n,e,2)}function xs(e){var n=e.alternate;return e===_||n!==null&&n===_}function gh(e,n){Bl=Qo=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function hh(e,n,t){if((t&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,eg(e,t)}}var Ko={readContext:He,use:bs,useCallback:pe,useContext:pe,useEffect:pe,useImperativeHandle:pe,useLayoutEffect:pe,useInsertionEffect:pe,useMemo:pe,useReducer:pe,useRef:pe,useState:pe,useDebugValue:pe,useDeferredValue:pe,useTransition:pe,useSyncExternalStore:pe,useId:pe,useHostTransitionStatus:pe,useFormState:pe,useActionState:pe,useOptimistic:pe,useMemoCache:pe,useCacheRefresh:pe,useEffectEvent:pe},vh={readContext:He,use:bs,useCallback:function(e,n){return $e().memoizedState=[e,n===void 0?null:n],e},useContext:He,useEffect:qf,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,No(4194308,4,lh.bind(null,n,e),t)},useLayoutEffect:function(e,n){return No(4194308,4,e,n)},useInsertionEffect:function(e,n){No(4,2,e,n)},useMemo:function(e,n){var t=$e();n=n===void 0?null:n;var a=e();if(La){qt(!0);try{e()}finally{qt(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=$e();if(t!==void 0){var l=t(n);if(La){qt(!0);try{t(n)}finally{qt(!1)}}}else l=n;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=r0.bind(null,_,e),[a.memoizedState,e]},useRef:function(e){var n=$e();return e={current:e},n.memoizedState=e},useState:function(e){e=mc(e);var n=e.queue,t=mh.bind(null,_,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:Ad,useDeferredValue:function(e,n){var t=$e();return Rd(t,e,n)},useTransition:function(){var e=mc(!1);return e=uh.bind(null,_,e.queue,!0,!1),$e().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=_,l=$e();if(V){if(t===void 0)throw Error(N(407));t=t()}else{if(t=n(),ne===null)throw Error(N(349));(G&127)!==0||Yg(a,n,t)}l.memoizedState=t;var r={value:t,getSnapshot:n};return l.queue=r,qf(Qg.bind(null,a,r,e),[e]),a.flags|=2048,Il(9,{destroy:void 0},Zg.bind(null,a,r,t,n),null),t},useId:function(){var e=$e(),n=ne.identifierPrefix;if(V){var t=lt,a=at;t=(a&~(1<<32-wn(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Xo++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=Px++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Ed,useFormState:Vf,useActionState:Vf,useOptimistic:function(e){var n=$e();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Dd.bind(null,_,!0,t),t.dispatch=n,[e,n]},useMemoCache:Sd,useCacheRefresh:function(){return $e().memoizedState=l0.bind(null,_)},useEffectEvent:function(e){var n=$e(),t={impl:e};return n.memoizedState=t,function(){if((Z&2)!==0)throw Error(N(440));return t.impl.apply(void 0,arguments)}}},bh={readContext:He,use:bs,useCallback:ih,useContext:He,useEffect:kd,useImperativeHandle:rh,useInsertionEffect:th,useLayoutEffect:ah,useMemo:oh,useReducer:wo,useRef:eh,useState:function(){return wo(wt)},useDebugValue:Ad,useDeferredValue:function(e,n){var t=ge();return sh(t,ee.memoizedState,e,n)},useTransition:function(){var e=wo(wt)[0],n=ge().memoizedState;return[typeof e=="boolean"?e:gi(e),n]},useSyncExternalStore:Gg,useId:ph,useHostTransitionStatus:Ed,useFormState:Uf,useActionState:Uf,useOptimistic:function(e,n){var t=ge();return Fg(t,ee,e,n)},useMemoCache:Sd,useCacheRefresh:fh,useEffectEvent:nh},i0={readContext:He,use:bs,useCallback:ih,useContext:He,useEffect:kd,useImperativeHandle:rh,useInsertionEffect:th,useLayoutEffect:ah,useMemo:oh,useReducer:ku,useRef:eh,useState:function(){return ku(wt)},useDebugValue:Ad,useDeferredValue:function(e,n){var t=ge();return ee===null?Rd(t,e,n):sh(t,ee.memoizedState,e,n)},useTransition:function(){var e=ku(wt)[0],n=ge().memoizedState;return[typeof e=="boolean"?e:gi(e),n]},useSyncExternalStore:Gg,useId:ph,useHostTransitionStatus:Ed,useFormState:If,useActionState:If,useOptimistic:function(e,n){var t=ge();return ee!==null?Fg(t,ee,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Sd,useCacheRefresh:fh,useEffectEvent:nh};function Au(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:te({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var vc={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Nn(),l=Jt(a);l.payload=n,t!=null&&(l.callback=t),n=$t(e,l,a),n!==null&&(un(n,e,a),_r(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Nn(),l=Jt(a);l.tag=1,l.payload=n,t!=null&&(l.callback=t),n=$t(e,l,a),n!==null&&(un(n,e,a),_r(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Nn(),a=Jt(t);a.tag=2,n!=null&&(a.callback=n),n=$t(e,a,t),n!==null&&(un(n,e,t),_r(n,e,t))}};function Gf(e,n,t,a,l,r,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,i):n.prototype&&n.prototype.isPureReactComponent?!Fr(t,a)||!Fr(l,r):!0}function Yf(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&vc.enqueueReplaceState(n,n.state,null)}function Va(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=te({},t));for(var l in e)t[l]===void 0&&(t[l]=e[l])}return t}function yh(e){Lo(e)}function xh(e){console.error(e)}function wh(e){Lo(e)}function Fo(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Zf(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function bc(e,n,t){return t=Jt(t),t.tag=3,t.payload={element:null},t.callback=function(){Fo(e,n)},t}function Nh(e){return e=Jt(e),e.tag=3,e}function Th(e,n,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var r=a.value;e.payload=function(){return l(r)},e.callback=function(){Zf(n,t,a)}}var i=t.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Zf(n,t,a),typeof l!="function"&&(ea===null?ea=new Set([this]):ea.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function o0(e,n,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&Oa(n,t,l,!0),t=Ue.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Ge===null?as():t.alternate===null&&fe===0&&(fe=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===Go?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Ou(e,a,l)),!1;case 22:return t.flags|=65536,a===Go?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Ou(e,a,l)),!1}throw Error(N(435,t.tag))}return Ou(e,a,l),as(),!1}if(V)return n=Ue.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,a!==ic&&(e=Error(N(422),{cause:a}),$r(zn(e,t)))):(a!==ic&&(n=Error(N(423),{cause:a}),$r(zn(n,t))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=zn(a,t),l=bc(e.stateNode,a,l),Cu(e,l),fe!==4&&(fe=2)),!1;var r=Error(N(520),{cause:a});if(r=zn(r,t),Yr===null?Yr=[r]:Yr.push(r),fe!==4&&(fe=2),n===null)return!0;a=zn(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=l&-l,t.lanes|=e,e=bc(t.stateNode,a,e),Cu(t,e),!1;case 1:if(n=t.type,r=t.stateNode,(t.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(ea===null||!ea.has(r))))return t.flags|=65536,l&=-l,t.lanes|=l,l=Nh(l),Th(l,e,t,a),Cu(t,l),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var zd=Error(N(461)),xe=!1;function Te(e,n,t,a){n.child=e===null?_g(n,null,t,a):_a(n,e.child,t,a)}function Qf(e,n,t,a,l){t=t.render;var r=n.ref;if("ref"in a){var i={};for(var o in a)o!=="ref"&&(i[o]=a[o])}else i=a;return ja(n),a=xd(e,n,t,i,r,l),o=wd(),e!==null&&!xe?(Nd(e,n,l),Nt(e,n,l)):(V&&o&&gs(n),n.flags|=1,Te(e,n,a,l),n.child)}function Xf(e,n,t,a,l){if(e===null){var r=t.type;return typeof r=="function"&&!dd(r)&&r.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=r,Sh(e,n,r,a,l)):(e=bo(t.type,null,a,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(r=e.child,!Bd(e,l)){var i=r.memoizedProps;if(t=t.compare,t=t!==null?t:Fr,t(i,a)&&e.ref===n.ref)return Nt(e,n,l)}return n.flags|=1,e=ht(r,a),e.ref=n.ref,e.return=n,n.child=e}function Sh(e,n,t,a,l){if(e!==null){var r=e.memoizedProps;if(Fr(r,a)&&e.ref===n.ref)if(xe=!1,n.pendingProps=a=r,Bd(e,l))(e.flags&131072)!==0&&(xe=!0);else return n.lanes=e.lanes,Nt(e,n,l)}return yc(e,n,t,a,l)}function Ch(e,n,t,a){var l=a.children,r=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(r=r!==null?r.baseLanes|t:t,e!==null){for(a=n.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~r}else a=0,n.child=null;return Kf(e,n,r,t,a)}if((t&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&xo(n,r!==null?r.cachePool:null),r!==null?Hf(n,r):pc(),Ug(n);else return a=n.lanes=536870912,Kf(e,n,r!==null?r.baseLanes|t:t,t,a)}else r!==null?(xo(n,r.cachePool),Hf(n,r),Wt(),n.memoizedState=null):(e!==null&&xo(n,null),pc(),Wt());return Te(e,n,l,t),n.child}function Ir(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Kf(e,n,t,a,l){var r=md();return r=r===null?null:{parent:ye._currentValue,pool:r},n.memoizedState={baseLanes:t,cachePool:r},e!==null&&xo(n,null),pc(),Ug(n),e!==null&&Oa(e,n,a,!0),n.childLanes=l,null}function To(e,n){return n=ws({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Ff(e,n,t){return _a(n,e.child,null,t),e=To(n,n.pendingProps),e.flags|=2,hn(n),n.memoizedState=null,e}function s0(e,n,t){var a=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(V){if(a.mode==="hidden")return e=To(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ir(null,e);if(fc(n),(e=re)?(e=Cv(e,Mn),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:la!==null?{id:at,overflow:lt}:null,retryLane:536870912,hydrationErrors:null},t=Dg(e),t.return=n,n.child=t,Me=n,re=null)):e=null,e===null)throw ra(n);return n.lanes=536870912,null}return To(n,a)}var r=e.memoizedState;if(r!==null){var i=r.dehydrated;if(fc(n),l)if(n.flags&256)n.flags&=-257,n=Ff(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(N(558));else if(xe||Oa(e,n,t,!1),l=(t&e.childLanes)!==0,xe||l){if(ia.current===null){if(a=ne,a!==null&&(i=ng(a,t),i!==0&&i!==r.retryLane))throw r.retryLane=i,Ya(e,i),un(a,e,i),zd;as()}n=Ff(e,n,t)}else e=r.treeContext,re=Bn(i.nextSibling),Me=n,V=!0,Ft=null,Mn=!1,e!==null&&Mg(n,e),n=To(n,a),n.flags|=134221824;return n}return e=ht(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function fl(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(N(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function yc(e,n,t,a,l){return ja(n),t=xd(e,n,t,a,void 0,l),a=wd(),e!==null&&!xe?(Nd(e,n,l),Nt(e,n,l)):(V&&a&&gs(n),n.flags|=1,Te(e,n,t,l),n.child)}function Jf(e,n,t,a,l,r){return ja(n),n.updateQueue=null,t=qg(n,a,t,l),Ig(e),a=wd(),e!==null&&!xe?(Nd(e,n,r),Nt(e,n,r)):(V&&a&&gs(n),n.flags|=1,Te(e,n,t,r),n.child)}function $f(e,n,t,a,l){if(ja(n),n.stateNode===null){var r=Sl,i=t.contextType;typeof i=="object"&&i!==null&&(r=He(i)),r=new t(a,r),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=vc,n.stateNode=r,r._reactInternals=n,r=n.stateNode,r.props=a,r.state=n.memoizedState,r.refs={},hd(n),i=t.contextType,r.context=typeof i=="object"&&i!==null?He(i):Sl,r.state=n.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Au(n,t,i,a),r.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(i=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),i!==r.state&&vc.enqueueReplaceState(r,r.state,null),Vr(n,a,r,l),Lr(),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){r=n.stateNode;var o=n.memoizedProps,s=Va(t,o);r.props=s;var u=r.context,d=t.contextType;i=Sl,typeof d=="object"&&d!==null&&(i=He(d));var v=t.getDerivedStateFromProps;d=typeof v=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=n.pendingProps!==o,d||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||u!==i)&&Yf(n,r,a,i),Ut=!1;var p=n.memoizedState;r.state=p,Vr(n,a,r,l),Lr(),u=n.memoizedState,o||p!==u||Ut?(typeof v=="function"&&(Au(n,t,v,a),u=n.memoizedState),(s=Ut||Gf(n,t,s,a,p,u,i))?(d||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(n.flags|=4194308)):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=u),r.props=a,r.state=u,r.context=i,a=s):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{r=n.stateNode,cc(e,n),i=n.memoizedProps,d=Va(t,i),r.props=d,v=n.pendingProps,p=r.context,u=t.contextType,s=Sl,typeof u=="object"&&u!==null&&(s=He(u)),o=t.getDerivedStateFromProps,(u=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(i!==v||p!==s)&&Yf(n,r,a,s),Ut=!1,p=n.memoizedState,r.state=p,Vr(n,a,r,l),Lr();var h=n.memoizedState;i!==v||p!==h||Ut||e!==null&&e.dependencies!==null&&qo(e.dependencies)?(typeof o=="function"&&(Au(n,t,o,a),h=n.memoizedState),(d=Ut||Gf(n,t,d,a,p,h,s)||e!==null&&e.dependencies!==null&&qo(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,h,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,h,s)),typeof r.componentDidUpdate=="function"&&(n.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof r.componentDidUpdate!="function"||i===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=h),r.props=a,r.state=h,r.context=s,a=d):(typeof r.componentDidUpdate!="function"||i===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),a=!1)}return r=a,fl(e,n),a=(n.flags&128)!==0,r||a?(r=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:r.render(),n.flags|=1,e!==null&&a?(n.child=_a(n,e.child,null,l),n.child=_a(n,null,t,l)):Te(e,n,t,l),n.memoizedState=r.state,e=n.child):e=Nt(e,n,l),e}function Pf(e,n,t,a){return Ba(),n.flags|=256,Te(e,n,t,a),n.child}var xc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wc(e){return{baseLanes:e,cachePool:Og()}}function Nc(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=bn),e}function kh(e,n,t){var a=n.pendingProps,l=!1,r=(n.flags&128)!==0,i;if((i=r)||(i=e!==null&&e.memoizedState===null?!1:(Le.current&2)!==0),i&&(l=!0,n.flags&=-129),i=(n.flags&32)!==0,n.flags&=-33,e===null){if(V){if(l?Pt(n):Wt(),(e=re)?(e=Cv(e,Mn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:la!==null?{id:at,overflow:lt}:null,retryLane:536870912,hydrationErrors:null},t=Dg(e),t.return=n,n.child=t,Me=n,re=null)):e=null,e===null)throw ra(n);return Zd(e)?n.lanes=32:n.lanes=536870912,null}return r=a.children,a=a.fallback,l?(Wt(),l=n.mode,r=ws({mode:"hidden",children:r},l),a=Ea(a,l,t,null),r.return=n,a.return=n,r.sibling=a,n.child=r,a=n.child,a.memoizedState=wc(t),a.childLanes=Nc(e,i,t),n.memoizedState=xc,Ir(null,a)):(Pt(n),Md(n,r))}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(s!==null)return u0(e,n,r,i,a,s,o,t)}return l?(Wt(),l=a.fallback,r=n.mode,o=e.child,s=o.sibling,a=ht(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,s!==null?l=ht(s,l):(l=Ea(l,r,t,null),l.flags|=2),l.return=n,a.return=n,a.sibling=l,n.child=a,Ir(null,a),a=n.child,l=e.child.memoizedState,l===null?l=wc(t):(r=l.cachePool,r!==null?(o=ye._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=Og(),l={baseLanes:l.baseLanes|t,cachePool:r}),a.memoizedState=l,a.childLanes=Nc(e,i,t),n.memoizedState=xc,Ir(e.child,a)):(Pt(n),t=e.child,e=t.sibling,t=ht(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(i=n.deletions,i===null?(n.deletions=[e],n.flags|=16):i.push(e)),n.child=t,n.memoizedState=null,t)}function Md(e,n){return n=ws({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function ws(e,n){return e=sn(22,e,null,n),e.lanes=0,e}function ao(e,n,t){return _a(n,e.child,null,t),e=Md(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function u0(e,n,t,a,l,r,i,o){if(t)return n.flags&256?(Pt(n),n.flags&=-257,ao(e,n,o)):n.memoizedState!==null?(Wt(),n.child=e.child,n.flags|=128,null):(Wt(),r=l.fallback,i=n.mode,l=ws({mode:"visible",children:l.children},i),r=Ea(r,i,o,null),r.flags|=2,l.return=n,r.return=n,l.sibling=r,n.child=l,_a(n,e.child,null,o),l=n.child,l.memoizedState=wc(o),l.childLanes=Nc(e,a,o),n.memoizedState=xc,Ir(null,l));if(Pt(n),Zd(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var s=a.dgst;return a=s,a!==""&&(l=Error(N(419)),l.stack="",l.digest=a,$r({value:l,source:null,stack:null})),ao(e,n,o)}if(xe||Oa(e,n,o,!1),a=(o&e.childLanes)!==0,xe||a){if(ia.current!==null)return ao(e,n,o);if(a=ne,a!==null&&(l=ng(a,o),l!==0&&l!==i.retryLane))throw i.retryLane=l,Ya(e,l),un(a,e,l),zd;return Xc(r)||as(),ao(e,n,o)}return Xc(r)?(n.flags|=192,n.child=e.child,null):(e=i.treeContext,re=Bn(r.nextSibling),Me=n,V=!0,Ft=null,Mn=!1,e!==null&&Mg(n,e),n=Md(n,l.children),n.flags|=134221824,n)}function Wf(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),yo(e.return,n,t)}function em(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Zo(t)===null&&(n=e),e=e.sibling}return n}function lo(e,n,t,a,l,r){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:r}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=a,i.tail=t,i.tailMode=l,i.treeForkCount=r)}function Ru(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Tc(e,n,t){var a=n.pendingProps,l=a.revealOrder,r=a.tail;a=a.children;var i=Le.current;if(n.flags&128)return Wr(n,i),null;var o=(i&2)!==0;if(o?(i=i&1|2,n.flags|=128):i&=1,Wr(n,i),l==="backwards"&&e!==null?(Ru(e),Te(e,n,a,t),Ru(e)):Te(e,n,a,t),a=V?Jr:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wf(e,t,n);else if(e.tag===19)Wf(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":t=em(n.child),t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null,Ru(n)),lo(n,!0,l,null,r,a);break;case"unstable_legacy-backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&Zo(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}lo(n,!0,t,null,r,a);break;case"together":lo(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=em(n.child),t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),lo(n,!1,l,t,r,a)}return n.child}function nm(e,n,t){var a=n.pendingProps;return Yt(n,n.type,a.value),Te(e,n,a.children,t),n.child}function Nt(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),sa|=n.lanes,(t&n.childLanes)===0)if(e!==null){if(Oa(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(N(153));if(n.child!==null){for(e=n.child,t=ht(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ht(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Bd(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&qo(e)))}function c0(e,n,t){switch(n.tag){case 3:Oo(n,n.stateNode.containerInfo),Yt(n,ye,e.memoizedState.cache),Ba();break;case 27:case 5:Ju(n);break;case 4:Oo(n,n.stateNode.containerInfo);break;case 10:Yt(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,fc(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Pt(n),n.flags|=128,null;a=Oa(e,n,t,!1);var l=n.child.childLanes;return a||(t&l)!==0?kh(e,n,t):(Pt(n),e=Nt(e,n,t),e!==null?e.sibling:null)}Pt(n);break;case 19:if(n.flags&128)return Tc(e,n,t);if(l=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(Oa(e,n,t,!1),a=(t&n.childLanes)!==0),l){if(a)return Tc(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Wr(n,Le.current),a)break;return null;case 22:return n.lanes=0,Ch(e,n,t,n.pendingProps);case 24:Yt(n,ye,e.memoizedState.cache)}return Nt(e,n,t)}function Ah(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)xe=!0;else{if(!Bd(e,t)&&(n.flags&128)===0)return xe=!1,c0(e,n,t);xe=(e.flags&131072)!==0}else xe=!1,V&&(n.flags&1048576)!==0&&zg(n,Jr,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=Sa(n.elementType),n.type=e,typeof e=="function")dd(e)?(a=Va(e,a),n.tag=1,n=$f(null,n,e,a,t)):(n.tag=0,n=yc(null,n,e,a,t));else{if(e!=null){var l=e.$$typeof;if(l===Pc){n.tag=11,n=Qf(null,n,e,a,t);break e}else if(l===Wc){n.tag=14,n=Xf(null,n,e,a,t);break e}else if(l===nt){n.tag=10,n.type=e,n=nm(null,n,t);break e}}throw n=Ku(e)||e,Error(N(306,n,""))}}return n;case 0:return yc(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,l=Va(a,n.pendingProps),$f(e,n,a,l,t);case 3:e:{if(Oo(n,n.stateNode.containerInfo),e===null)throw Error(N(387));a=n.pendingProps;var r=n.memoizedState;l=r.element,cc(e,n),Vr(n,a,null,t);var i=n.memoizedState;if(a=i.cache,Yt(n,ye,a),a!==r.cache&&sc(n,[ye],t,!0),Lr(),a=i.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:i.cache},n.updateQueue.baseState=r,n.memoizedState=r,n.flags&256){n=Pf(e,n,a,t);break e}else if(a!==l){l=zn(Error(N(424)),n),$r(l),n=Pf(e,n,a,t);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,re=Bn(e.firstChild),Me=n,V=!0,Ft=null,Mn=!0,t=_g(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(Ba(),a===l){n=Nt(e,n,t);break e}Te(e,n,a,t)}n=n.child}return n;case 26:return fl(e,n),e===null?(t=Rm(n.type,null,n.pendingProps,null))?n.memoizedState=t:V||(n.stateNode=hv(n.type,n.pendingProps,Kt.current,n)):n.memoizedState=Rm(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Ju(n),e===null&&V&&(a=n.stateNode=kv(n.type,n.pendingProps,Kt.current),Me=n,Mn=!0,l=re,ca(n.type)?(Kc=l,re=Bn(a.firstChild)):re=l),Te(e,n,n.pendingProps.children,t),fl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&V&&((l=a=re)&&(a=t1(a,n.type,n.pendingProps,Mn),a!==null?(n.stateNode=a,Me=n,re=Bn(a.firstChild),Mn=!1,l=!0):l=!1),l||ra(n)),Ju(n),l=n.type,r=n.pendingProps,i=e!==null?e.memoizedProps:null,a=r.children,Yc(l,r)?a=null:i!==null&&Yc(l,i)&&(n.flags|=32),n.memoizedState!==null&&(l=xd(e,n,Wx,null,null,t),Kl._currentValue=l),fl(e,n),Te(e,n,a,t),n.child;case 6:return e===null&&V&&((e=t=re)&&(t=a1(t,n.pendingProps,Mn),t!==null?(n.stateNode=t,Me=n,re=null,e=!0):e=!1),e||ra(n)),null;case 13:return kh(e,n,t);case 4:return Oo(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=_a(n,null,a,t):Te(e,n,a,t),n.child;case 11:return Qf(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,fl(e,n),Te(e,n,a,t),n.child;case 8:return Te(e,n,n.pendingProps.children,t),n.child;case 12:return Te(e,n,n.pendingProps.children,t),n.child;case 10:return nm(e,n,t);case 9:return l=n.type._context,a=n.pendingProps.children,ja(n),l=He(l),a=a(l),n.flags|=1,Te(e,n,a,t),n.child;case 14:return Xf(e,n,n.type,n.pendingProps,t);case 15:return Sh(e,n,n.type,n.pendingProps,t);case 19:return Tc(e,n,t);case 31:return s0(e,n,t);case 22:return Ch(e,n,t,n.pendingProps);case 24:return ja(n),a=He(ye),e===null?(l=md(),l===null&&(l=ne,r=fd(),l.pooledCache=r,r.refCount++,r!==null&&(l.pooledCacheLanes|=t),l=r),n.memoizedState={parent:a,cache:l},hd(n),Yt(n,ye,l)):((e.lanes&t)!==0&&(cc(e,n),Vr(n,null,null,t),Lr()),l=e.memoizedState,r=n.memoizedState,l.parent!==a?(l={parent:a,cache:a},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Yt(n,ye,a)):(a=r.cache,Yt(n,ye,a),a!==l.cache&&sc(n,[ye],t,!0))),Te(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:V&&gs(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:fl(e,n),Te(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(N(156,n.tag))}function ft(e){e.flags|=4}function Eu(e,n,t,a,l){var r;if((r=(e.mode&32)!==0)&&(r=t===null?zm(n,a):zm(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),r){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(tv())e.flags|=8192;else throw za=Go,gd}else e.flags&=-16777217}function tm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Dv(n))if(tv())e.flags|=8192;else throw za=Go,gd}function ro(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Pm():536870912,e.lanes|=n,ql|=n)}function Sr(e,n){if(!V)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function le(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function d0(e,n,t){var a=n.pendingProps;switch(pd(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return le(n),null;case 1:return le(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),vt(ye),Ll(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(dl(n)?ft(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Su())),le(n),null;case 26:var l=n.type,r=n.memoizedState;return e===null?(ft(n),r!==null?(le(n),tm(n,r)):(le(n),Eu(n,l,null,a,t))):r?r!==e.memoizedState?(ft(n),le(n),tm(n,r)):(le(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&ft(n),le(n),Eu(n,l,e,a,t)),null;case 27:if(jo(n),t=Kt.current,l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ft(n);else{if(!a){if(n.stateNode===null)throw Error(N(166));return le(n),n.subtreeFlags&=-33554433,null}e=rt.current,dl(n)?Ef(n,e):(e=kv(l,a,t),n.stateNode=e,ft(n))}return le(n),n.subtreeFlags&=-33554433,null;case 5:if(jo(n),l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ft(n);else{if(!a){if(n.stateNode===null)throw Error(N(166));return le(n),n.subtreeFlags&=-33554433,null}if(r=rt.current,dl(n))Ef(n,r);else{var i=ai(Kt.current);switch(r){case 1:r=i.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=i.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=i.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=i.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?i.createElement("select",{is:a.is}):i.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?i.createElement(l,{is:a.is}):i.createElement(l)}}r[je]=n,r[dn]=a;e:for(i=n.child;i!==null;){if(i.tag===5||i.tag===6)r.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break e;for(;i.sibling===null;){if(i.return===null||i.return===n)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}n.stateNode=r;e:switch(Ve(r,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ft(n)}}return le(n),n.subtreeFlags&=-33554433,Eu(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&ft(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(N(166));if(e=Kt.current,dl(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,l=Me,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[je]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||mv(e.nodeValue,t)),e||ra(n,!0)}else e=ai(e).createTextNode(a),e[je]=n,n.stateNode=e}return le(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=dl(n),t!==null){if(e===null){if(!a)throw Error(N(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(557));e[je]=n}else Ba(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;le(n),e=!1}else t=Su(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(hn(n),n):(hn(n),null);if((n.flags&128)!==0)throw Error(N(558))}return le(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=dl(n),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(N(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(N(317));l[je]=n}else Ba(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;le(n),l=!1}else l=Su(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(hn(n),n):(hn(n),null)}return hn(n),(n.flags&128)!==0?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==l&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),ro(n,n.updateQueue),le(n),null);case 4:return Ll(),e===null&&qd(n.stateNode.containerInfo),n.flags|=67108864,le(n),null;case 10:return vt(n.type),le(n),null;case 19:if(bd(n),a=n.memoizedState,a===null)return le(n),null;if(l=(n.flags&128)!==0,r=a.rendering,r===null)if(l)Sr(a,!1);else{if(fe!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(r=Zo(e),r!==null){for(n.flags|=128,Sr(a,!1),e=r.updateQueue,n.updateQueue=e,ro(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)Eg(t,e),t=t.sibling;return Wr(n,Le.current&1|2),V&&mt(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&yn()>ns&&(n.flags|=128,l=!0,Sr(a,!1),n.lanes=4194304)}else{if(!l)if(e=Zo(r),e!==null){if(n.flags|=128,l=!0,e=e.updateQueue,n.updateQueue=e,ro(n,e),Sr(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!V)return le(n),null}else 2*yn()-a.renderingStartTime>ns&&t!==536870912&&(n.flags|=128,l=!0,Sr(a,!1),n.lanes=4194304);a.isBackwards?(r.sibling=n.child,n.child=r):(e=a.last,e!==null?e.sibling=r:n.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=yn(),e.sibling=null,r=Le.current,r=l?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||V?Wr(n,r):(t=r,ie(Ue,n),ie(Le,t),Ge===null&&(Ge=n)),V&&mt(n,a.treeForkCount),e}return le(n),null;case 22:case 23:return hn(n),vd(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(t&536870912)!==0&&(n.flags&128)===0&&(le(n),n.subtreeFlags&6&&(n.flags|=8192)):le(n),t=n.updateQueue,t!==null&&ro(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&_e(Da),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),vt(ye),le(n),null;case 25:return null;case 30:return n.flags|=33554432,le(n),null}throw Error(N(156,n.tag))}function p0(e,n){switch(pd(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return vt(ye),Ll(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return jo(n),null;case 31:if(n.memoizedState!==null){if(hn(n),n.alternate===null)throw Error(N(340));Ba()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(hn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(N(340));Ba()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return bd(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Ll(),null;case 10:return vt(n.type),null;case 22:case 23:return hn(n),vd(),e!==null&&_e(Da),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return vt(ye),null;case 25:return null;default:return null}}function Rh(e,n){switch(pd(n),n.tag){case 3:vt(ye),Ll();break;case 26:case 27:case 5:jo(n);break;case 4:Ll();break;case 31:n.memoizedState!==null&&hn(n);break;case 13:hn(n);break;case 19:bd(n);break;case 10:vt(n.type);break;case 22:case 23:hn(n),vd(),e!==null&&_e(Da);break;case 24:vt(ye)}}function hi(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&e)===e){a=void 0;var r=t.create,i=t.inst;a=r(),i.destroy=a}t=t.next}while(t!==l)}}catch(o){W(n,n.return,o)}}function oa(e,n,t){try{var a=n.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var r=l.next;a=r;do{if((a.tag&e)===e){var i=a.inst,o=i.destroy;if(o!==void 0){i.destroy=void 0,l=n;var s=t,u=o;try{u()}catch(d){W(l,s,d)}}}a=a.next}while(a!==r)}}catch(d){W(n,n.return,d)}}function Eh(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{Vg(n,t)}catch(a){W(e,e.return,a)}}}function Dh(e,n,t){t.props=Va(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){W(e,n,a)}}function Wn(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,r=yt(e.memoizedProps,l);(l.ref===null||l.ref.name!==r)&&(l.ref=xv(r)),a=l.ref;break;case 7:if(e.stateNode===null){var i=new Sn(e);cn(e.child,!1,e1,i,void 0,void 0),e.stateNode=i}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(o){W(e,n,o)}}function Oe(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){W(e,n,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){W(e,n,l)}else t.current=null}function Jo(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)Sv(e.stateNode,n[t])}function am(e){for(var n=e.return;n!==null&&(jd(n)&&Sv(e.stateNode,n.stateNode),!Od(n));)n=n.return}function qr(e){for(var n=e.return;n!==null&&(jd(n)&&n1(e.stateNode,n.stateNode),!Od(n));)n=n.return}function Od(e){return e.tag===5||e.tag===3||e.tag===27}function jd(e){return e&&e.tag===7&&e.stateNode!==null}function Sc(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){W(e,e.return,l)}}function Du(e,n,t){try{var a=e.stateNode;H0(a,e.type,t,n),a[dn]=n}catch(l){W(e,e.return,l)}}function zh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ca(e.type)||e.tag===4}function zu(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ca(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cc(e,n,t,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(l,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(l),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=tt)),Jo(e,a),Y=!0;else if(l!==4&&(l===27&&(Jo(e,a),a=null,ca(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Cc(e,n,t,a),e=e.sibling;e!==null;)Cc(e,n,t,a),e=e.sibling}function $o(e,n,t,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?t.insertBefore(l,n):t.appendChild(l),Jo(e,a),Y=!0;else if(l!==4&&(l===27&&(Jo(e,a),a=null,ca(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for($o(e,n,t,a),e=e.sibling;e!==null;)$o(e,n,t,a),e=e.sibling}function Mh(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Ve(n,a,t),n[je]=e,n[dn]=t}catch(r){W(e,e.return,r)}}var Po=!1,vn=null;function lm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Po=!0)}var et=null;function rm(){var e=et;return et=null,e}var on=0;function er(e,n,t,a,l){return on=0,Bh(e.child,n,t,a,l)}function Bh(e,n,t,a,l){for(var r=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(a!==null){var o=Zc(i);a.push(o),o.view&&(r=!0)}else r||Zc(i).view&&(r=!0);Po=!0,vv(i,on===0?n:n+"_"+on,t),on++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||Bh(e.child,n,t,a,l)&&(r=!0));e=e.sibling}return r}function ot(e,n){for(;e!==null;)e.tag===5?bv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ot(e.child,n)),e=e.sibling}function So(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(So(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(N(544));var t=n.name;n=Ct(n.default,n.share),n!=="none"&&(er(e,t,n,null,!1)||ot(e.child,!1))}e=e.sibling}}function kc(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,l=yt(a,t),r=Ct(a.default,t.paired?a.share:a.enter);r!=="none"?er(e,l,r,null,!1)?(So(e),t.paired||n||Gl(e,a.onEnter)):ot(e.child,!1):So(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)kc(e,n),e=e.sibling;else So(e)}function Ac(e){if(vn!==null&&vn.size!==0){var n=vn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var l=n.get(a);if(l!==void 0){var r=Ct(t.default,t.share);if(r!=="none"&&(er(e,a,r,null,!1)?(r=e.stateNode,l.paired=r,r.paired=l,Gl(e,t.onShare)):ot(e.child,!1)),n.delete(a),n.size===0)break}}}Ac(e)}e=e.sibling}}}function Rc(e){if(e.tag===30){var n=e.memoizedProps,t=yt(n,e.stateNode),a=vn!==null?vn.get(t):void 0,l=Ct(n.default,a!==void 0?n.share:n.exit);l!=="none"&&(er(e,t,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,vn.delete(t),Gl(e,n.onShare)):Gl(e,n.onExit):ot(e.child,!1)),vn!==null&&Ac(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Rc(e),e=e.sibling;else vn!==null&&Ac(e)}function Oh(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=yt(n,e.stateNode);n=Ct(n.default,n.update),e.flags&=-5,n!=="none"&&er(e,t,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Oh(e);e=e.sibling}}function Ec(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,ot(e.child,!1))}Ec(e)}e=e.sibling}}function Co(e){if(e.tag===30)e.stateNode.paired=null,ot(e.child,!1),Ec(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Co(e),e=e.sibling;else Ec(e)}function jh(e){for(e=e.child;e!==null;)e.tag===30?ot(e.child,!1):(e.subtreeFlags&33554432)!==0&&jh(e),e=e.sibling}function Hd(e,n,t,a,l,r,i){for(var o=!1;n!==null;){if(n.tag===5){var s=n.stateNode;if(r!==null&&on<r.length){var u=r[on],d=Zc(s);(u.view||d.view)&&(o=!0);var v;if(v=(e.flags&4)===0)if(d.clip)v=!0;else{v=u.rect;var p=d.rect;v=v.y!==p.y||v.x!==p.x||v.height!==p.height||v.width!==p.width}v&&(e.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&vv(s,on===0?t:t+"_"+on,l),o&&(e.flags&4)!==0||(et===null&&(et=[]),et.push(s,on===0?a:a+"_"+on,n.memoizedProps)),on++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&i?e.flags|=n.flags&32:Hd(e,n.child,t,a,l,r,i)&&(o=!0));n=n.sibling}return o}function Hh(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,l=yt(t,a),r=Ct(t.default,t.update);if(n){a=a.clones;var i=a===null?null:a.map(q0)}else i=e.memoizedState,e.memoizedState=null;a=e;var o=e.child;on=0,l=Hd(a,o,l,l,r,i,!1),(e.flags&4)!==0&&l&&(n||Gl(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Hh(e,n);e=e.sibling}}var Ee=!1,K=!1,Jn=!1,Mu=!1,im=typeof WeakSet=="function"?WeakSet:Set,De=null,$n=!1,Mr=!1,Wo=!1,Dc=!1;function f0(e,n,t){if(e=e.containerInfo,qc=Fl,e=wg(e),sd(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var r=l.anchorOffset,i=l.focusNode;l=l.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var o=0,s=-1,u=-1,d=0,v=0,p=e,h=null;n:for(;;){for(var x;p!==a||r!==0&&p.nodeType!==3||(s=o+r),p!==i||l!==0&&p.nodeType!==3||(u=o+l),p.nodeType===3&&(o+=p.nodeValue.length),(x=p.firstChild)!==null;)h=p,p=x;for(;;){if(p===e)break n;if(h===a&&++d===r&&(s=o),h===i&&++v===l&&(u=o),(x=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=x}a=s===-1||u===-1?null:{start:s,end:u}}else a=null}a=a||{start:0,end:0}}else a=null;for(Gc={focusedElem:e,selectionRange:a},Fl=!1,t=(t&335544064)===t,De=n,n=t?9270:1024;De!==null;){if(e=De,t&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)t&&Rc(a[r]);if(e.alternate===null&&(e.flags&2)!==0)t&&lm(e),io(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Rc(a),io(t);continue}else if(a!==null&&a.memoizedState!==null){t&&lm(e),io(t);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,De=a):(t&&Oh(e),io(t))}}vn=null}function io(e){for(;De!==null;){var n=De,t=e,a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&a!==null){t=void 0,l=a.memoizedProps,a=a.memoizedState;var r=n.stateNode;try{var i=Va(n.type,l);t=r.getSnapshotBeforeUpdate(i,a),r.__reactInternalSnapshotBeforeUpdate=t}catch(o){W(n,n.return,o)}}break;case 3:if((l&1024)!==0){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Qc(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Qc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=yt(a.memoizedProps,a.stateNode),l=n.memoizedProps,l=Ct(l.default,l.update),l!=="none"&&er(a,t,l,a.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(N(163))}if(a=n.sibling,a!==null){a.return=n.return,De=a;break}De=n.return}}function _h(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Pn(e,t),a&4&&hi(5,t);break;case 1:if(Pn(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(i){W(t,t.return,i)}else{var l=Va(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(l,n,e.__reactInternalSnapshotBeforeUpdate)}catch(i){W(t,t.return,i)}}a&64&&Eh(t),a&512&&Wn(t,t.return);break;case 3:if(Pn(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{Vg(e,n)}catch(i){W(t,t.return,i)}}break;case 27:n===null&&a&4&&Mh(t);case 26:case 5:Pn(e,t),n===null&&a&4&&Sc(t),a&512&&Wn(t,t.return);break;case 12:Pn(e,t);break;case 31:Pn(e,t),a&4&&Ih(e,t);break;case 13:Pn(e,t),a&4&&qh(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=C0.bind(null,t),l1(e,t))));break;case 22:if(a=t.memoizedState!==null||Ee,!a){var r=n!==null&&n.memoizedState!==null||K;n=Ee,l=K,Ee=a,(K=r)&&!l?(a=2,(t.subtreeFlags&8772)!==0&&(a|=1),Vn(e,t,a)):Pn(e,t),Ee=n,K=l}break;case 30:Pn(e,t),a&512&&Wn(t,t.return);break;case 7:a&512&&Wn(t,t.return);default:Pn(e,t)}}function zc(e,n){for(e=e.child;e!==null;)Lh(e,n),e=e.sibling}function Lh(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,r=e.memoizedProps.style,i=r!=null&&r.hasOwnProperty("display")?r.display:null;l.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){W(e,e.return,s)}Mc(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Y=!0}catch(s){W(e,e.return,s)}break;case 18:try{var o=e.stateNode;n?Nm(o,!0):Nm(e.stateNode,!1)}catch(s){W(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&zc(e,n);break;default:zc(e,n)}}function Mc(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:Lh(t,a);break e;case 22:t.memoizedState===null&&Mc(t,a);break e;default:Mc(t,a)}}e=e.sibling}}function Vh(e){var n=e.alternate;n!==null&&(e.alternate=null,Vh(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&us(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ue=null,ln=!1;function Ln(e,n,t){for(t=t.child;t!==null;)Uh(e,n,t),t=t.sibling}function Uh(e,n,t){if(xn&&typeof xn.onCommitFiberUnmount=="function")try{xn.onCommitFiberUnmount(ui,t)}catch{}switch(t.tag){case 26:K||Oe(t,n),Ln(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!K&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:K||Oe(t,n),qr(t);var a=ue,l=ln;ca(t.type)&&(ue=t.stateNode,ln=!1),Ln(e,n,t),Av(t.stateNode,t.type,t.memoizedProps),ue=a,ln=l;break;case 5:K||Oe(t,n),qr(t);case 6:if(t.tag===6&&qr(t),a=ue,l=ln,ue=null,Ln(e,n,t),ue=a,ln=l,ue!==null)if(ln)try{(ue.nodeType===9?ue.body:ue.nodeName==="HTML"?ue.ownerDocument.body:ue).removeChild(t.stateNode),Y=!0}catch(r){W(t,n,r)}else try{ue.removeChild(t.stateNode),Y=!0}catch(r){W(t,n,r)}break;case 18:ue!==null&&(ln?(e=ue,wm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Jl(e)):wm(ue,t.stateNode));break;case 4:a=ue,l=ln,ue=t.stateNode.containerInfo,ln=!0,Ln(e,n,t),ue=a,ln=l;break;case 0:case 11:case 14:case 15:oa(2,t,n),K||oa(4,t,n),Ln(e,n,t);break;case 1:K||(Oe(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Dh(t,n,a)),Ln(e,n,t);break;case 21:Ln(e,n,t);break;case 22:K=(a=K)||t.memoizedState!==null,Ln(e,n,t),K=a;break;case 30:Oe(t,n),Ln(e,n,t);break;case 7:K||Oe(t,n),Ln(e,n,t);break;default:Ln(e,n,t)}}function Ih(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Jl(e)}catch(t){W(n,n.return,t)}}}function qh(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Jl(e)}catch(t){W(n,n.return,t)}}function m0(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new im),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new im),n;default:throw Error(N(435,e.tag))}}function oo(e,n){var t=m0(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var l=k0.bind(null,e,a);a.then(l,l)}})}function Fe(e,n,t){var a=n.deletions;if(a!==null)for(var l=0;l<a.length;l++){var r=a[l],i=e,o=n,s=o;e:for(;s!==null;){switch(s.tag){case 27:if(ca(s.type)){ue=s.stateNode,ln=!1;break e}break;case 5:ue=s.stateNode,ln=!1;break e;case 3:case 4:ue=s.stateNode.containerInfo,ln=!0;break e}s=s.return}if(ue===null)throw Error(N(160));Uh(i,o,r),ue=null,ln=!1,i=r.alternate,i!==null&&(i.return=null),r.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Gh(n,e,t),n=n.sibling}var Un=null;function Gh(e,n,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var i=a[r];i.ref.impl=i.nextImpl}Fe(n,e,t),Je(e),l&4&&(oa(3,e,e.return),hi(3,e),oa(5,e,e.return));break;case 1:Fe(n,e,t),Je(e),l&512&&(K||a===null||Oe(a,a.return)),l&64&&Ee&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(r=Un,Fe(n,e,t),Je(e),l&512&&(K||a===null||Oe(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Ee)e.stateNode=hv(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,l=r.ownerDocument||r;n:switch(n){case"title":a=l.getElementsByTagName("title")[0],(!a||a[pi]||a[je]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(n),l.head.insertBefore(a,l.querySelector("head > title"))),Ve(a,n,t),a[je]=e,ze(a),n=a;break e;case"link":if(r=Dm("link","href",l).get(n+(t.href||""))){for(i=0;i<r.length;i++)if(a=r[i],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){r.splice(i,1);break n}}a=l.createElement(n),Ve(a,n,t),l.head.appendChild(a);break;case"meta":if(r=Dm("meta","content",l).get(n+(t.content||""))){for(i=0;i<r.length;i++)if(a=r[i],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){r.splice(i,1);break n}}a=l.createElement(n),Ve(a,n,t),l.head.appendChild(a);break;default:throw Error(N(468,n))}a[je]=e,ze(a),n=a}e.stateNode=n}else Ee||Fc(r,e.type,e.stateNode);else e.stateNode=Em(r,t,e.memoizedProps);else l!==t?(l===null?(n=a.stateNode,n===null||K||n.parentNode.removeChild(n)):l.count--,t===null?Ee||Fc(r,e.type,e.stateNode):Em(r,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Du(e,e.memoizedProps,a.memoizedProps);break;case 27:Fe(n,e,t),Je(e),l&512&&(K||a===null||Oe(a,a.return)),a!==null&&l&4&&Du(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=Jn,Jn=!1,Fe(n,e,t),Jn=r,Je(e),l&512&&(K||a===null||Oe(a,a.return)),e.flags&32){n=e.stateNode;try{Ul(n,""),Y=!0}catch(d){W(e,e.return,d)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,Du(e,n,a!==null?a.memoizedProps:n)),l&1024&&(Mu=!0);break;case 6:if(Fe(n,e,t),Je(e),l&4){if(e.stateNode===null)throw Error(N(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Y=!0}catch(d){W(e,e.return,d)}}break;case 3:if(Y=!1,Eo=null,r=Un,Un=li(n.containerInfo),Fe(n,e,t),Un=r,Je(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Jl(n.containerInfo)}catch(d){W(e,e.return,d)}Mu&&(Mu=!1,Yh(e)),Y=!1;break;case 4:l=Jn,Jn=Ee,a=pf(),r=Un,Un=li(e.stateNode.containerInfo),Fe(n,e,t),Je(e),Un=r,Y&&Mr&&(Wo=!0),Y=a,Jn=l;break;case 12:Fe(n,e,t),Je(e);break;case 31:Fe(n,e,t),Je(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,oo(e,n)));break;case 13:Fe(n,e,t),Je(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ns=yn()),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,oo(e,n)));break;case 22:r=e.memoizedState!==null,i=a!==null&&a.memoizedState!==null;var o=Ee,s=K,u=Jn;Ee=o||r,Jn=u||r,K=s||i,Fe(n,e,t),K=s,Jn=u,Ee=o,Je(e),l&8192&&(n=e.stateNode,n._visibility=r?n._visibility&-2:n._visibility|1,!r||a===null||i||Ee||K||(n=i||K,t=Ee,a=K,Ee=r||Ee,K=n,Lt(e,2),Ee=t,K=a),!r&&Jn||zc(e,r)),l&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,oo(e,t))));break;case 19:Fe(n,e,t),Je(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,oo(e,n)));break;case 30:l&512&&(K||a===null||Oe(a,a.return)),l=pf(),r=Mr,i=(t&335544064)===t,o=e.memoizedProps,Mr=i&&Ct(o.default,o.update)!=="none",Fe(n,e,t),Je(e),i&&a!==null&&Y&&(e.flags|=4),Mr=r,Y=l;break;case 21:break;case 7:l&512&&(K||a===null||Oe(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Fe(n,e,t),Je(e)}}function Je(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(zh(a)){t=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if(jd(l)){var r=l.stateNode;a===null?a=[r]:a.push(r)}if(Od(l))break;l=l.return}var i=a;if(t==null)throw Error(N(160));switch(t.tag){case 27:var o=t.stateNode,s=zu(e);$o(e,s,o,i);break;case 5:var u=t.stateNode;t.flags&32&&(Ul(u,""),t.flags&=-33);var d=zu(e);$o(e,d,u,i);break;case 3:case 4:var v=t.stateNode.containerInfo,p=zu(e);Cc(e,p,v,i);break;default:throw Error(N(161))}}catch(h){W(e,e.return,h)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Yh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Yh(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fl=!0,n.reset(),Fl=!1),e=e.sibling}}function pl(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Zh(n,e),n=n.sibling;else Hh(n,!1)}function Zh(e,n){var t=e.alternate;if(t===null)kc(e,!1);else switch(e.tag){case 3:if(Dc=$n=!1,rm(),pl(n,e),!$n&&!Wo){if(e=et,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var l=e[a+1];bv(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Dc=!0}et=null;break;case 5:pl(n,e);break;case 4:a=$n,$n=!1,pl(n,e),$n&&(Wo=!0),$n=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?kc(e,!1):pl(n,e));break;case 30:a=$n,l=rm(),$n=!1,pl(n,e),$n&&(e.flags|=4);var r=e.memoizedProps,i=e.stateNode;n=yt(r,i),i=yt(t.memoizedProps,i);var o=Ct(r.default,r.update);o==="none"?n=!1:(r=t.memoizedState,t.memoizedState=null,t=e.child,on=0,n=Hd(e,t,n,i,o,r,!0),on!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Gl(e,e.memoizedProps.onUpdate),et=l):l!==null&&(l.push.apply(l,et),et=l),$n=(e.flags&32)!==0?!0:a;break;default:pl(n,e)}}function Pn(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)_h(e,n.alternate,n),n=n.sibling}function Lt(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:oa(4,t,t.return),Lt(t,a);break;case 1:Oe(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&Dh(t,t.return,l),Lt(t,a);break;case 27:(a&2)!==0&&Av(t.stateNode,t.type,t.memoizedProps);case 5:Oe(t,t.return),t.tag!==5&&t.tag!==27||qr(t),Lt(t,a);break;case 6:qr(t);break;case 26:Oe(t,t.return),l=t.stateNode,t.memoizedState!==null||l===null||K||l.parentNode.removeChild(l),Lt(t,a);break;case 22:t.memoizedState===null&&Lt(t,a);break;case 30:Oe(t,t.return),Lt(t,a);break;case 7:Oe(t,t.return);default:Lt(t,a)}e=e.sibling}}function Vn(e,n,t){for(t=(n.subtreeFlags&8772)!==0?t:t&-2,n=n.child;n!==null;){var a=n.alternate,l=e,r=n,i=r.flags,o=(t&1)!==0;switch(r.tag){case 0:case 11:case 15:Vn(l,r,t),hi(4,r);break;case 1:if(Vn(l,r,t),a=r,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(d){W(a,a.return,d)}if(a=r,l=a.updateQueue,l!==null){var s=a.stateNode;try{var u=l.shared.hiddenCallbacks;if(u!==null)for(l.shared.hiddenCallbacks=null,l=0;l<u.length;l++)Lg(u[l],s)}catch(d){W(a,a.return,d)}}o&&i&64&&Eh(r),Wn(r,r.return);break;case 27:(t&2)!==0&&Mh(r);case 5:r.tag!==5&&r.tag!==27||am(r),Vn(l,r,t),o&&a===null&&i&4&&Sc(r),Wn(r,r.return);break;case 6:am(r);break;case 26:s=r.stateNode,r.memoizedState!==null||s===null||Ee||Fc(li(s.ownerDocument),r.type,s),Vn(l,r,t),o&&a===null&&i&4&&Sc(r),Wn(r,r.return);break;case 12:Vn(l,r,t);break;case 31:Vn(l,r,t),o&&i&4&&Ih(l,r);break;case 13:Vn(l,r,t),o&&i&4&&qh(l,r);break;case 22:r.memoizedState===null&&Vn(l,r,t),Wn(r,r.return);break;case 30:Vn(l,r,t),Wn(r,r.return);break;case 7:Wn(r,r.return);default:Vn(l,r,t)}n=n.sibling}}function _d(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&mi(t))}function Ld(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&mi(e))}function kn(e,n,t,a){var l=(t&335544064)===t;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Qh(e,n,t,a),n=n.sibling;else l&&jh(n)}function Qh(e,n,t,a){var l=(t&335544064)===t;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Co(n);var r=n.flags;switch(n.tag){case 0:case 11:case 15:kn(e,n,t,a),r&2048&&hi(9,n);break;case 1:kn(e,n,t,a);break;case 3:kn(e,n,t,a),l&&Dc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,n.alternate!==null&&(r=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==r&&(n.refCount++,r!=null&&mi(r)));break;case 12:if(r&2048){kn(e,n,t,a),r=n.stateNode;try{var i=n.memoizedProps,o=i.id,s=i.onPostCommit;typeof s=="function"&&s(o,n.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(u){W(n,n.return,u)}}else kn(e,n,t,a);break;case 31:kn(e,n,t,a);break;case 13:kn(e,n,t,a);break;case 23:break;case 22:i=n.stateNode,o=n.alternate,n.memoizedState!==null?(l&&o!==null&&o.memoizedState===null&&Co(o),i._visibility&2?kn(e,n,t,a):Gr(e,n)):(l&&o!==null&&o.memoizedState!==null&&Co(n),i._visibility&2?kn(e,n,t,a):(i._visibility|=2,ml(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),r&2048&&_d(o,n);break;case 24:kn(e,n,t,a),r&2048&&Ld(n.alternate,n);break;case 30:l&&(r=n.alternate,r!==null&&(ot(r.child,!0),ot(n.child,!0))),kn(e,n,t,a);break;default:kn(e,n,t,a)}}function ml(e,n,t,a,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var r=e,i=n,o=t,s=a,u=i.flags;switch(i.tag){case 0:case 11:case 15:ml(r,i,o,s,l),hi(8,i);break;case 23:break;case 22:var d=i.stateNode;i.memoizedState!==null?d._visibility&2?ml(r,i,o,s,l):Gr(r,i):(d._visibility|=2,ml(r,i,o,s,l)),l&&u&2048&&_d(i.alternate,i);break;case 24:ml(r,i,o,s,l),l&&u&2048&&Ld(i.alternate,i);break;default:ml(r,i,o,s,l)}n=n.sibling}}function Gr(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,l=a.flags;switch(a.tag){case 22:Gr(t,a),l&2048&&_d(a.alternate,a);break;case 24:Gr(t,a),l&2048&&Ld(a.alternate,a);break;default:Gr(t,a)}n=n.sibling}}var Ca=8192;function Na(e,n,t){if(e.subtreeFlags&Ca)for(e=e.child;e!==null;)Xh(e,n,t),e=e.sibling}function Xh(e,n,t){switch(e.tag){case 26:Na(e,n,t),e.flags&Ca&&(e.memoizedState!==null?b1(t,Un,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Mm(t,e)));break;case 5:Na(e,n,t),e.flags&Ca&&(e=e.stateNode,(n&335544128)===n&&Mm(t,e));break;case 3:case 4:var a=Un;Un=li(e.stateNode.containerInfo),Na(e,n,t),Un=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Ca,Ca=16777216,Na(e,n,t),Ca=a):Na(e,n,t));break;case 30:if((e.flags&Ca)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,vn===null&&(vn=new Map),vn.set(a,l)}Na(e,n,t);break;default:Na(e,n,t)}}function Kh(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Cr(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];De=a,Jh(a,e)}Kh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fh(e),e=e.sibling}function Fh(e){switch(e.tag){case 0:case 11:case 15:Cr(e),e.flags&2048&&oa(9,e,e.return);break;case 3:Cr(e);break;case 12:Cr(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ko(e)):Cr(e);break;default:Cr(e)}}function ko(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];De=a,Jh(a,e)}Kh(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:oa(8,n,n.return),ko(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,ko(n));break;default:ko(n)}e=e.sibling}}function Jh(e,n){for(;De!==null;){var t=De;switch(t.tag){case 0:case 11:case 15:oa(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:mi(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,De=a;else e:for(t=e;De!==null;){a=De;var l=a.sibling,r=a.return;if(Vh(a),a===t){De=null;break e}if(l!==null){l.return=r,De=l;break e}De=r}}}var g0={getCacheForType:function(e){var n=He(ye),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return He(ye).controller.signal}},h0=typeof WeakMap=="function"?WeakMap:Map,Z=0,ne=null,I=null,G=0,$=0,mn=null,Zt=!1,nr=!1,Vd=!1,Tt=0,fe=0,sa=0,Ma=0,es=0,bn=0,ql=0,Yr=null,rn=null,Bc=!1,Ns=0,$h=0,ns=1/0,ts=null,ea=null,de=0,qn=null,Ua=null,it=0,Oc=0,jc=null,Ph=null,jl=null,Hl=null,_l=null,Zr=0,Ao=null;function Nn(){return(Z&2)!==0&&G!==0?G&-G:B.T!==null?Id():tg()}function Wh(){if(bn===0)if((G&536870912)===0||V){var e=Ki;Ki<<=1,(Ki&3932160)===0&&(Ki=262144),bn=e}else bn=536870912;return e=Ue.current,e!==null&&(e.flags|=32),bn}function Gl(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=xv(yt(e.memoizedProps,t))),Hl===null&&(Hl=[]),Hl.push(n.bind(null,a))}}function un(e,n,t){(e===ne&&($===2||$===9)||e.cancelPendingCommit!==null)&&(Yl(e,0),Qt(e,G,bn,!1)),di(e,t),((Z&2)===0||e!==ne)&&(e===ne&&((Z&2)===0&&(Ma|=t),fe===4&&Qt(e,G,bn,!1)),ut(e))}function ev(e,n,t){if((Z&6)!==0)throw Error(N(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||ci(e,n),l=a?y0(e,n):Bu(e,n,!0),r=a;do{if(l===0){nr&&!a&&Qt(e,n,0,!1);break}else{if(t=e.current.alternate,r&&!v0(t)){l=Bu(e,n,!1),r=!1;continue}if(l===2){if(r=n,e.errorRecoveryDisabledLanes&r)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){n=i;e:{var o=e;l=Yr;var s=o.current.memoizedState.isDehydrated;if(s&&(Yl(o,i).flags|=256),i=Bu(o,i,!1),i!==2&&i!==6){if(Vd&&!s){o.errorRecoveryDisabledLanes|=r,Ma|=r,l=4;break e}r=rn,rn=l,r!==null&&(rn===null?rn=r:rn.push.apply(rn,r))}l=i}if(r=!1,l!==2)continue}}if(l===1){Yl(e,0),Qt(e,n,0,!0);break}e:{switch(a=e,r=l,r){case 0:case 1:throw Error(N(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Qt(a,n,bn,!Zt);break e;case 2:rn=null;break;case 3:case 5:break;default:throw Error(N(329))}if((n&62914560)===n&&(l=Ns+300-yn(),10<l)){if(Qt(a,n,bn,!Zt),ss(a,0,!0)!==0)break e;it=n,a.timeoutHandle=Gd(om.bind(null,a,t,rn,ts,Bc,n,bn,Ma,ql,Zt,r,"Throttled",-0,0),l);break e}om(a,t,rn,ts,Bc,n,bn,Ma,ql,Zt,r,null,-0,0)}}break}while(!0);ut(e)}function om(e,n,t,a,l,r,i,o,s,u,d,v,p,h){e.timeoutHandle=-1;var x=n.subtreeFlags,w=(r&335544064)===r;if(v=null,(w||x&8192||(x&16785408)===16785408)&&(v={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:tt},vn=null,Xh(n,r,v),w&&(x=v,w=e.containerInfo,w=(w.nodeType===9?w:w.ownerDocument).__reactViewTransition,w!=null&&(x.count++,x.waitingForViewTransition=!0,x=ri.bind(x),w.finished.then(x,x))),x=(r&62914560)===r?Ns-yn():(r&4194048)===r?$h-yn():0,x=y1(v,x),x!==null)){it=r,e.cancelPendingCommit=x(um.bind(null,e,n,r,t,a,l,i,o,s,u,d,v,null,p,h)),Qt(e,r,i,!u);return}um(e,n,r,t,a,l,i,o,s,u,d,v)}function v0(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],r=l.getSnapshot;l=l.value;try{if(!Tn(r(),l))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qt(e,n,t,a){n=$m(e,n),n&=~es,n&=~Ma,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var l=n;0<l;){var r=31-wn(l),i=1<<r;a[r]=-1,l&=~i}t!==0&&Wm(e,t,n)}function Ts(){return(Z&6)===0?(vi(0,!1),!1):!0}function Ud(){if(I!==null){if($===0)var e=I.return;else e=I,gt=Za=null,Td(e),Ml=null,Pr=0,e=I;for(;e!==null;)Rh(e.alternate,e),e=e.return;I=null}}function Yl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,V0(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),it=0,Ud(),ne=e,I=t=ht(e.current,null),G=n,$=0,mn=null,Zt=!1,nr=ci(e,n),Vd=!1,ql=bn=es=Ma=sa=fe=0,rn=Yr=null,Bc=!1,Tt=$m(e,n),fs(),t}function nv(e,n){_=null,B.H=Ko,n===Wl||n===hs?(n=Of(),$=3):n===gd?(n=Of(),$=4):$=n===zd?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,mn=n,I===null&&(fe=1,Fo(e,zn(n,e.current)))}function tv(){var e=Ue.current;return e===null?!0:(G&4194048)===G?Ge===null:(G&62914560)===G||(G&536870912)!==0?e===Ge:!1}function av(){var e=B.H;return B.H=Ko,e===null?Ko:e}function lv(){var e=B.A;return B.A=g0,e}function as(){fe=4,Zt||(G&4194048)!==G&&Ue.current!==null||(nr=!0),(sa&134217727)===0&&(Ma&134217727)===0||ne===null||Qt(ne,G,bn,!1)}function Bu(e,n,t){var a=Z;Z|=2;var l=av(),r=lv();(ne!==e||G!==n)&&(ts=null,Yl(e,n)),n=!1;var i=fe;e:do try{if($!==0&&I!==null){var o=I,s=mn;switch($){case 8:Ud(),i=6;break e;case 3:case 2:case 9:case 6:Ue.current===null&&(n=!0);var u=$;if($=0,mn=null,Al(e,o,s,u),t&&nr){i=0;break e}break;default:u=$,$=0,mn=null,Al(e,o,s,u)}}b0(),i=fe;break}catch(d){nv(e,d)}while(!0);return n&&e.shellSuspendCounter++,gt=Za=null,Z=a,B.H=l,B.A=r,I===null&&(ne=null,G=0,fs()),i}function b0(){for(;I!==null;)rv(I)}function y0(e,n){var t=Z;Z|=2;var a=av(),l=lv();ne!==e||G!==n?(ts=null,ns=yn()+500,Yl(e,n)):nr=ci(e,n);e:do try{if($!==0&&I!==null){n=I;var r=mn;n:switch($){case 1:$=0,mn=null,Al(e,n,r,1);break;case 2:case 9:if(Bf(r)){$=0,mn=null,sm(n);break}n=function(){$!==2&&$!==9||ne!==e||($=7),ut(e)},r.then(n,n);break e;case 3:$=7;break e;case 4:$=5;break e;case 7:Bf(r)?($=0,mn=null,sm(n)):($=0,mn=null,Al(e,n,r,7));break;case 5:var i=null;switch(I.tag){case 26:i=I.memoizedState;case 5:case 27:var o=I;if(i?Dv(i):o.stateNode.complete){$=0,mn=null;var s=o.sibling;if(s!==null)I=s;else{var u=o.return;u!==null?(I=u,Ss(u)):I=null}break n}}$=0,mn=null,Al(e,n,r,5);break;case 6:$=0,mn=null,Al(e,n,r,6);break;case 8:Ud(),fe=6;break e;default:throw Error(N(462))}}x0();break}catch(d){nv(e,d)}while(!0);return gt=Za=null,B.H=a,B.A=l,Z=t,I!==null?0:(ne=null,G=0,fs(),fe)}function x0(){for(;I!==null&&!_y();)rv(I)}function rv(e){var n=Ah(e.alternate,e,Tt);e.memoizedProps=e.pendingProps,n===null?Ss(e):I=n}function sm(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=Jf(t,n,n.pendingProps,n.type,void 0,G);break;case 11:n=Jf(t,n,n.pendingProps,n.type.render,n.ref,G);break;case 5:Td(n);var a=n;a===Me&&(V?(Io(a),a.tag===5&&a.stateNode!=null&&(re=a.stateNode)):(Io(a),V=!0));default:Rh(t,n),n=I=Eg(n,Tt),n=Ah(t,n,Tt)}e.memoizedProps=e.pendingProps,n===null?Ss(e):I=n}function Al(e,n,t,a){gt=Za=null,Td(n),Ml=null,Pr=0;var l=n.return;try{if(o0(e,l,n,t,G)){fe=1,Fo(e,zn(t,e.current)),I=null;return}}catch(r){if(l!==null)throw I=l,r;fe=1,Fo(e,zn(t,e.current)),I=null;return}n.flags&32768?(V||a===1?e=!0:nr||(G&536870912)!==0?e=!1:(Zt=e=!0,(a===2||a===9||a===3||a===6)&&(a=Ue.current,a!==null&&a.tag===13&&(a.flags|=16384))),iv(n,e)):Ss(n)}function Ss(e){var n=e;do{if((n.flags&32768)!==0){iv(n,Zt);return}e=n.return;var t=d0(n.alternate,n,Tt);if(t!==null){I=t;return}if(n=n.sibling,n!==null){I=n;return}I=n=e}while(n!==null);fe===0&&(fe=5)}function iv(e,n){do{var t=p0(e.alternate,e);if(t!==null){t.flags&=32767,I=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){I=e;return}I=e=t}while(e!==null);fe=6,I=null}function um(e,n,t,a,l,r,i,o,s,u,d,v){e.cancelPendingCommit=null;do Cs();while(de!==0);if((Z&6)!==0)throw Error(N(327));if(n!==null){if(n===e.current)throw Error(N(177));e===ne&&(I=ne=null,G=0),Ua=n,qn=e,it=t,jc=l,Ph=a,w0(e,n,t,i,o,s,v)}}function w0(e,n,t,a,l,r,i){var o=n.lanes|n.childLanes;if(Oc=o,o|=ud,Xy(e,t,o,a,l,r),Hl=null,(t&335544064)===t?(_l=Fx(e),a=10262):(_l=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,A0(Ho,function(){return Vc(),null})):(e.callbackNode=null,e.callbackPriority=0),Po=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null,l=Q.p,Q.p=2,r=Z,Z|=4;try{f0(e,n,t)}finally{Z=r,Q.p=l,B.T=a}}de=1,Po?jl=Z0(i,e.containerInfo,_l,Hc,_c,T0,Lc,Vc,N0,null,null):(Hc(),_c(),Lc())}function N0(e){if(de!==0){var n=qn.onRecoverableError;n(e,{componentStack:null})}}function T0(){de===3&&(de=0,Zh(Ua,qn),de=4)}function Hc(){if(de===1){de=0;var e=qn,n=Ua,t=it,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=B.T,B.T=null;var l=Q.p;Q.p=2;var r=Z;Z|=4;try{Mr=Wo=!1,Gh(n,e,t),t=Gc;var i=wg(e.containerInfo),o=t.focusedElem,s=t.selectionRange;if(i!==o&&o&&o.ownerDocument&&xg(o.ownerDocument.documentElement,o)){if(s!==null&&sd(o)){var u=s.start,d=s.end;if(d===void 0&&(d=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(d,o.value.length);else{var v=o.ownerDocument||document,p=v&&v.defaultView||window;if(p.getSelection){var h=p.getSelection(),x=o.textContent.length,w=Math.min(s.start,x),k=s.end===void 0?w:Math.min(s.end,x);!h.extend&&w>k&&(i=k,k=w,w=i);var g=Cf(o,w),m=Cf(o,k);if(g&&m&&(h.rangeCount!==1||h.anchorNode!==g.node||h.anchorOffset!==g.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var b=v.createRange();b.setStart(g.node,g.offset),h.removeAllRanges(),w>k?(h.addRange(b),h.extend(m.node,m.offset)):(b.setEnd(m.node,m.offset),h.addRange(b))}}}}for(v=[],h=o;h=h.parentNode;)h.nodeType===1&&v.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<v.length;o++){var y=v[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Fl=!!qc,Gc=qc=null}finally{Z=r,Q.p=l,B.T=a}}e.current=n,de=2}}function _c(){if(de===2){de=0;var e=qn,n=Ua,t=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||t){t=B.T,B.T=null;var a=Q.p;Q.p=2;var l=Z;Z|=4;try{_h(e,n.alternate,n)}finally{Z=l,Q.p=a,B.T=t}}de=3}}function Lc(){if(de===4||de===3){de=0;var e=jl;jl=null,Ly();var n=qn,t=Ua,a=it,l=Ph,r=(a&335544064)===a?10262:10256;if((t.subtreeFlags&r)!==0||(t.flags&r)!==0?de=5:(de=0,Ua=qn=null,ov(n,n.pendingLanes)),r=n.pendingLanes,r===0&&(ea=null),td(a),t=t.stateNode,xn&&typeof xn.onCommitFiberRoot=="function")try{xn.onCommitFiberRoot(ui,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=B.T,r=Q.p,Q.p=2,B.T=null;try{for(var i=n.onRecoverableError,o=0;o<l.length;o++){var s=l[o];i(s.value,{componentStack:s.stack})}}finally{B.T=t,Q.p=r}}if(l=Hl,i=_l,_l=null,l!==null&&(Hl=null,i===null&&(i=[]),e!==null))for(s=0;s<l.length;s++)t=(0,l[s])(i),t!==void 0&&e.finished.finally(t);(it&3)!==0&&Cs(),ut(n),r=n.pendingLanes,(a&261930)!==0&&(r&42)!==0?n===Ao?Zr++:(Zr=0,Ao=n):(Zr=0,Ao=null),vi(0,!1)}}function ov(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,mi(n)))}function Cs(){return jl!==null&&(jl.skipTransition(),jl=null),Hc(),_c(),Lc(),Vc()}function Vc(){if(de!==5)return!1;var e=qn,n=Oc;Oc=0;var t=td(it),a=B.T,l=Q.p;try{Q.p=32>t?32:t,B.T=null,t=jc,jc=null;var r=qn,i=it;if(de=0,Ua=qn=null,it=0,(Z&6)!==0)throw Error(N(331));var o=Z;if(Z|=4,Fh(r.current),Qh(r,r.current,i,t),Z=o,vi(0,!1),xn&&typeof xn.onPostCommitFiberRoot=="function")try{xn.onPostCommitFiberRoot(ui,r)}catch{}return!0}finally{Q.p=l,B.T=a,ov(e,n)}}function cm(e,n,t){n=zn(t,n),n=bc(e.stateNode,n,2),e=$t(e,n,2),e!==null&&(di(e,2),ut(e))}function W(e,n,t){if(e.tag===3)cm(e,e,t);else for(;n!==null;){if(n.tag===3){cm(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ea===null||!ea.has(a))){e=zn(t,e),t=Nh(2),a=$t(n,t,2),a!==null&&(Th(t,a,n,e),di(a,2),ut(a));break}}n=n.return}}function Ou(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new h0;var l=new Set;a.set(n,l)}else l=a.get(n),l===void 0&&(l=new Set,a.set(n,l));l.has(t)||(Vd=!0,l.add(t),e=S0.bind(null,e,n,t),n.then(e,e))}function S0(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,ne===e&&(G&t)===t&&((fe===4||fe===3&&(G&62914560)===G&&300>yn()-Ns)&&(Z&2)===0?Yl(e,0):es|=t,ql===G&&(ql=0)),ut(e)}function sv(e,n){n===0&&(n=Pm()),e=Ya(e,n),e!==null&&(di(e,n),ut(e))}function C0(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),sv(e,t)}function k0(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(N(314))}a!==null&&a.delete(n),sv(e,t)}function A0(e,n){return ed(e,n)}var Zl=null,gl=null,Uc=!1,ls=!1,ju=!1,Xt=0;function ut(e){e!==gl&&e.next===null&&(gl===null?Zl=gl=e:gl=gl.next=e),ls=!0,Uc||(Uc=!0,E0())}function vi(e,n){if(!ju&&ls){ju=!0;do for(var t=!1,a=Zl;a!==null;){if(!n)if(e!==0){var l=a.pendingLanes;if(l===0)var r=0;else{var i=a.suspendedLanes,o=a.pingedLanes;r=(1<<31-wn(42|e)+1)-1,r&=l&~(i&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,dm(a,r))}else r=G,r=ss(a,a===ne?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||ci(a,r)||(t=!0,dm(a,r));a=a.next}while(t);ju=!1}}function R0(){uv()}function uv(){ls=Uc=!1;var e=0;Xt!==0&&L0()&&(e=Xt);for(var n=yn(),t=null,a=Zl;a!==null;){var l=a.next,r=cv(a,n);r===0?(a.next=null,t===null?Zl=l:t.next=l,l===null&&(gl=t)):(t=a,(e!==0||(r&3)!==0)&&(ls=!0)),a=l}de!==0&&de!==5||vi(e,!1),Xt!==0&&(Xt=0)}function cv(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var i=31-wn(r),o=1<<i,s=l[i];s===-1?((o&t)===0||(o&a)!==0)&&(l[i]=Qy(o,n)):s<=n&&(e.expiredLanes|=o),r&=~o}if(n=ne,t=G,t=ss(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&($===2||$===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&fu(a),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||ci(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&fu(a),td(t)){case 2:case 8:t=Fm;break;case 32:t=Ho;break;case 268435456:t=Jm;break;default:t=Ho}return a=dv.bind(null,e),t=ed(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&fu(a),e.callbackPriority=2,e.callbackNode=null,2}function dv(e,n){if(de!==0&&de!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Cs()&&e.callbackNode!==t)return null;var a=G;return a=ss(e,e===ne?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(ev(e,a,n),cv(e,yn()),e.callbackNode!=null&&e.callbackNode===t?dv.bind(null,e):null)}function dm(e,n){if(Cs())return null;ev(e,n,!0)}function E0(){U0(function(){(Z&6)!==0?ed(Km,R0):uv()})}function Id(){if(Xt===0){var e=Ha;e===0&&(e=Xi,Xi<<=1,(Xi&261888)===0&&(Xi=256)),Xt=e}return Xt}function pm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:go(e)}function D0(e,n,t,a,l){if(n==="submit"&&t&&t.stateNode===l){var r=pm((l[dn]||null).action),i=a.submitter;i&&(n=(n=i[dn]||null)?pm(n.formAction):i.getAttribute("formAction"),n!==null&&(r=n,i=null));var o=new cs("action","action",null,a,l);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Xt!==0){var s=new FormData(l,i);hc(t,{pending:!0,data:s,method:l.method,action:r},null,s)}}else typeof r=="function"&&(o.preventDefault(),s=new FormData(l,i),hc(t,{pending:!0,data:s,method:l.method,action:r},r,s))},currentTarget:l}]})}}for(so=0;so<rc.length;so++)uo=rc[so],fm=uo.toLowerCase(),mm=uo[0].toUpperCase()+uo.slice(1),Gn(fm,"on"+mm);var uo,fm,mm,so;Gn(Tg,"onAnimationEnd");Gn(Sg,"onAnimationIteration");Gn(Cg,"onAnimationStart");Gn("dblclick","onDoubleClick");Gn("focusin","onFocus");Gn("focusout","onBlur");Gn(Ix,"onTransitionRun");Gn(qx,"onTransitionStart");Gn(Gx,"onTransitionCancel");Gn(kg,"onTransitionEnd");Vl("onMouseEnter",["mouseout","mouseover"]);Vl("onMouseLeave",["mouseout","mouseover"]);Vl("onPointerEnter",["pointerout","pointerover"]);Vl("onPointerLeave",["pointerout","pointerover"]);qa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));qa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));qa("onBeforeInput",["compositionend","keypress","textInput","paste"]);qa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));qa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));qa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ni="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),z0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ni));function pv(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],l=a.event;a=a.listeners;e:{var r=void 0;if(n)for(var i=a.length-1;0<=i;i--){var o=a[i],s=o.instance,u=o.currentTarget;if(o=o.listener,s!==r&&l.isPropagationStopped())break e;r=o,l.currentTarget=u;try{r(l)}catch(d){Lo(d)}l.currentTarget=null,r=s}else for(i=0;i<a.length;i++){if(o=a[i],s=o.instance,u=o.currentTarget,o=o.listener,s!==r&&l.isPropagationStopped())break e;r=o,l.currentTarget=u;try{r(l)}catch(d){Lo(d)}l.currentTarget=null,r=s}}}}function U(e,n){var t=n[sf];t===void 0&&(t=n[sf]=new Set);var a=e+"__bubble";t.has(a)||(fv(n,e,2,!1),t.add(a))}function Hu(e,n,t){var a=0;n&&(a|=4),fv(t,e,a,n)}var co="_reactListening"+Math.random().toString(36).slice(2);function qd(e){if(!e[co]){e[co]=!0,lg.forEach(function(t){t!=="selectionchange"&&(z0.has(t)||Hu(t,!1,e),Hu(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[co]||(n[co]=!0,Hu("selectionchange",!1,n))}}function fv(e,n,t,a){switch(_v(n)){case 2:var l=T1;break;case 8:l=S1;break;default:l=Fd}t=l.bind(null,n,t,e),l=void 0,!nc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function _u(e,n,t,a,l){var r=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var i=a.tag;if(i===3||i===4){var o=a.stateNode.containerInfo;if(o===l)break;if(i===4)for(i=a.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===l)return;i=i.return}for(;o!==null;){if(i=ka(o),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){a=r=i;continue e}o=o.parentNode}}a=a.return}pg(function(){var u=r,d=ld(t),v=[];e:{var p=Ag.get(e);if(p!==void 0){var h=cs,x=e;switch(e){case"keypress":if(vo(t)===0)break e;case"keydown":case"keyup":h=vx;break;case"focusin":x="focus",h=yu;break;case"focusout":x="blur",h=yu;break;case"beforeblur":case"afterblur":h=yu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=hf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=rx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Nx;break;case Tg:case Sg:case Cg:h=sx;break;case kg:h=Sx;break;case"scroll":case"scrollend":h=ax;break;case"wheel":h=kx;break;case"copy":case"cut":case"paste":h=cx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=bf;break;case"submit":h=xx;break;case"toggle":case"beforetoggle":h=Rx}var w=(n&4)!==0,k=!w&&(e==="scroll"||e==="scrollend"),g=w?p!==null?p+"Capture":null:p;w=[];for(var m=u,b;m!==null;){var y=m;if(b=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||b===null||g===null||(y=Xr(m,g),y!=null&&w.push(ti(m,y,b))),k)break;m=m.return}0<w.length&&(p=new h(p,x,null,t,d),v.push({event:p,listeners:w}))}}if((n&7)===0){e:{if(h=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",h&&t!==ec&&(x=t.relatedTarget||t.fromElement)&&(ka(x)||x[$l]))break e;(p||h)&&(x=d.window===d?d:(h=d.ownerDocument)?h.defaultView||h.parentWindow:window,p?(h=t.relatedTarget||t.toElement,p=u,h=h?ka(h):null,h!==null&&(k=si(h),w=h.tag,h!==k||w!==5&&w!==27&&w!==6)&&(h=null)):(p=null,h=u),p!==h&&(w=hf,y="onMouseLeave",g="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(w=bf,y="onPointerLeave",g="onPointerEnter",m="pointer"),k=p==null?x:Dr(p),b=h==null?x:Dr(h),x=new w(y,m+"leave",p,t,d),x.target=k,x.relatedTarget=b,y=null,ka(d)===u&&(w=new w(g,m+"enter",h,t,d),w.target=b,w.relatedTarget=k,y=w),k=y,w=p&&h?qu(p,h,M0):null,p!==null&&gm(v,x,p,w,!1),h!==null&&k!==null&&gm(v,k,h,w,!0)))}e:{if(p=u?Dr(u):window,h=p.nodeName&&p.nodeName.toLowerCase(),h==="select"||h==="input"&&p.type==="file")var T=Nf;else if(wf(p))if(bg)T=Lx;else{T=Hx;var D=jx}else h=p.nodeName,!h||h.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?u&&ad(u.elementType)&&(T=Nf):T=_x;if(T&&(T=T(e,u))){vg(v,T,t,d);break e}D&&D(e,p,u)}switch(D=u?Dr(u):window,e){case"focusin":(wf(D)||D.contentEditable==="true")&&(wl=D,ac=u,jr=null);break;case"focusout":jr=ac=wl=null;break;case"mousedown":lc=!0;break;case"contextmenu":case"mouseup":case"dragend":lc=!1,kf(v,t,d);break;case"selectionchange":if(Ux)break;case"keydown":case"keyup":kf(v,t,d)}var S;if(od)e:{switch(e){case"compositionstart":var A="onCompositionStart";break e;case"compositionend":A="onCompositionEnd";break e;case"compositionupdate":A="onCompositionUpdate";break e}A=void 0}else xl?gg(e,t)&&(A="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(A="onCompositionStart");A&&(mg&&t.locale!=="ko"&&(xl||A!=="onCompositionStart"?A==="onCompositionEnd"&&xl&&(S=fg()):(Gt=d,rd="value"in Gt?Gt.value:Gt.textContent,xl=!0)),D=rs(u,A),0<D.length&&(A=new vf(A,e,null,t,d),v.push({event:A,listeners:D}),S?A.data=S:(S=hg(t),S!==null&&(A.data=S)))),(S=Dx?zx(e,t):Mx(e,t))&&(A=rs(u,"onBeforeInput"),0<A.length&&(D=new vf("onBeforeInput","beforeinput",null,t,d),v.push({event:D,listeners:A}),D.data=S)),D0(v,e,u,t,d)}pv(v,n)})}function ti(e,n,t){return{instance:e,listener:n,currentTarget:t}}function rs(e,n){for(var t=n+"Capture",a=[];e!==null;){var l=e,r=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||r===null||(l=Xr(e,t),l!=null&&a.unshift(ti(e,l,r)),l=Xr(e,n),l!=null&&a.push(ti(e,l,r))),e.tag===3)return a;e=e.return}return[]}function M0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function gm(e,n,t,a,l){for(var r=n._reactName,i=[];t!==null&&t!==a;){var o=t,s=o.alternate,u=o.stateNode;if(o=o.tag,s!==null&&s===a)break;o!==5&&o!==26&&o!==27||u===null||(s=u,l?(u=Xr(t,r),u!=null&&i.unshift(ti(t,u,s))):l||(u=Xr(t,r),u!=null&&i.push(ti(t,u,s)))),t=t.return}i.length!==0&&e.push({event:n,listeners:i})}var B0=/\r\n?/g,O0=/\u0000|\uFFFD/g;function hm(e){return(typeof e=="string"?e:""+e).replace(B0,`
`).replace(O0,"")}function mv(e,n){return n=hm(n),hm(e)===n}function P(e,n,t,a,l,r){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Ul(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Ul(e,""+a);else return;break;case"className":Ji(e,"class",a);break;case"tabIndex":Ji(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Ji(e,t,a);break;case"style":dg(e,a,r);return;case"data":if(n!=="object"){Ji(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=go(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(n!=="input"&&P(e,n,"name",l.name,l,null),P(e,n,"formEncType",l.formEncType,l,null),P(e,n,"formMethod",l.formMethod,l,null),P(e,n,"formTarget",l.formTarget,l,null)):(P(e,n,"encType",l.encType,l,null),P(e,n,"method",l.method,l,null),P(e,n,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=go(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=tt);return;case"onScroll":a!=null&&U("scroll",e);return;case"onScrollEnd":a!=null&&U("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(N(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(N(60));r?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=go(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":U("beforetoggle",e),U("toggle",e),mo(e,"popover",a);break;case"xlinkActuate":pt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":pt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":pt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":pt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":pt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":pt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":pt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":pt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":pt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":mo(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=nx.get(t)||t,mo(e,t,a);else return}Y=!0}function Ic(e,n,t,a,l,r){switch(t){case"style":dg(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(N(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(N(60));r?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Ul(e,a);else if(typeof a=="number"||typeof a=="bigint")Ul(e,""+a);else return;break;case"onScroll":a!=null&&U("scroll",e);return;case"onScrollEnd":a!=null&&U("scrollend",e);return;case"onClick":a!=null&&(e.onclick=tt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!rg.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),r=t.slice(2,l?t.length-7:void 0),n=e[dn]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(r,n,l),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(r,a,l);break e}Y=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):mo(e,t,a)}return}Y=!0}function Ve(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":U("error",e),U("load",e);var a=!1,l=!1,r;for(r in t)if(t.hasOwnProperty(r)){var i=t[r];if(i!=null)switch(r){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(N(137,n));default:P(e,n,r,i,t,null)}}l&&P(e,n,"srcSet",t.srcSet,t,null),a&&P(e,n,"src",t.src,t,null);return;case"input":U("invalid",e);var o=r=i=l=null,s=null,u=null;for(a in t)if(t.hasOwnProperty(a)){var d=t[a];if(d!=null)switch(a){case"name":l=d;break;case"type":i=d;break;case"checked":s=d;break;case"defaultChecked":u=d;break;case"value":r=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(N(137,n));break;default:P(e,n,a,d,t,null)}}sg(e,r,o,s,u,i,l,!1);return;case"select":U("invalid",e),a=i=r=null;for(l in t)if(t.hasOwnProperty(l)&&(o=t[l],o!=null))switch(l){case"value":r=o;break;case"defaultValue":i=o;break;case"multiple":a=o;default:P(e,n,l,o,t,null)}n=r,t=i,e.multiple=!!a,n!=null?El(e,!!a,n,!1):t!=null&&El(e,!!a,t,!0);return;case"textarea":U("invalid",e),r=l=a=null;for(i in t)if(t.hasOwnProperty(i)&&(o=t[i],o!=null))switch(i){case"value":a=o;break;case"defaultValue":l=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(N(91));break;default:P(e,n,i,o,t,null)}cg(e,a,l,r);return;case"option":for(s in t)t.hasOwnProperty(s)&&(a=t[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":P(e,n,s,a,t,null));return;case"dialog":U("beforetoggle",e),U("toggle",e),U("cancel",e),U("close",e);break;case"iframe":case"object":U("load",e);break;case"video":case"audio":for(a=0;a<ni.length;a++)U(ni[a],e);break;case"image":U("error",e),U("load",e);break;case"details":U("toggle",e);break;case"embed":case"source":case"link":U("error",e),U("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in t)if(t.hasOwnProperty(u)&&(a=t[u],a!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(N(137,n));default:P(e,n,u,a,t,null)}return;default:if(ad(n)){for(d in t)t.hasOwnProperty(d)&&(a=t[d],a!==void 0&&Ic(e,n,d,a,t,void 0));return}}for(o in t)t.hasOwnProperty(o)&&(a=t[o],a!=null&&P(e,n,o,a,t,null))}var j0={};function H0(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,r=null,i=null,o=null,s=null,u=null,d=null;for(h in t){var v=t[h];if(t.hasOwnProperty(h)&&v!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=v;default:a.hasOwnProperty(h)||P(e,n,h,null,a,v)}}for(var p in a){var h=a[p];if(v=t[p],a.hasOwnProperty(p)&&(h!=null||v!=null))switch(p){case"type":h!==v&&(Y=!0),r=h;break;case"name":h!==v&&(Y=!0),l=h;break;case"checked":h!==v&&(Y=!0),u=h;break;case"defaultChecked":h!==v&&(Y=!0),d=h;break;case"value":h!==v&&(Y=!0),i=h;break;case"defaultValue":h!==v&&(Y=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(N(137,n));break;default:h!==v&&P(e,n,p,h,a,v)}}Wu(e,i,o,s,u,d,r,l);return;case"select":h=i=o=p=null;for(r in t)if(s=t[r],t.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(r)||P(e,n,r,null,a,s)}for(l in a)if(r=a[l],s=t[l],a.hasOwnProperty(l)&&(r!=null||s!=null))switch(l){case"value":r!==s&&(Y=!0),p=r;break;case"defaultValue":r!==s&&(Y=!0),o=r;break;case"multiple":r!==s&&(Y=!0),i=r;default:r!==s&&P(e,n,l,r,a,s)}n=o,t=i,a=h,p!=null?El(e,!!t,p,!1):!!a!=!!t&&(n!=null?El(e,!!t,n,!0):El(e,!!t,t?[]:"",!1));return;case"textarea":h=p=null;for(o in t)if(l=t[o],t.hasOwnProperty(o)&&l!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:P(e,n,o,null,a,l)}for(i in a)if(l=a[i],r=t[i],a.hasOwnProperty(i)&&(l!=null||r!=null))switch(i){case"value":l!==r&&(Y=!0),p=l;break;case"defaultValue":l!==r&&(Y=!0),h=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(N(91));break;default:l!==r&&P(e,n,i,l,a,r)}ug(e,p,h);return;case"option":for(var x in t)p=t[x],t.hasOwnProperty(x)&&p!=null&&!a.hasOwnProperty(x)&&(x==="selected"?e.selected=!1:P(e,n,x,null,a,p));for(s in a)p=a[s],h=t[s],a.hasOwnProperty(s)&&p!==h&&(p!=null||h!=null)&&(s==="selected"?(p!==h&&(Y=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol"):P(e,n,s,p,a,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in t)p=t[w],t.hasOwnProperty(w)&&p!=null&&!a.hasOwnProperty(w)&&P(e,n,w,null,a,p);for(u in a)if(p=a[u],h=t[u],a.hasOwnProperty(u)&&p!==h&&(p!=null||h!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(N(137,n));break;default:P(e,n,u,p,a,h)}return;default:if(ad(n)){for(var k in t)p=t[k],t.hasOwnProperty(k)&&p!==void 0&&!a.hasOwnProperty(k)&&Ic(e,n,k,void 0,a,p);for(d in a)p=a[d],h=t[d],!a.hasOwnProperty(d)||p===h||p===void 0&&h===void 0||Ic(e,n,d,p,a,h);return}}for(var g in t)p=t[g],t.hasOwnProperty(g)&&p!=null&&!a.hasOwnProperty(g)&&P(e,n,g,null,a,p);for(v in a)p=a[v],h=t[v],!a.hasOwnProperty(v)||p===h||p==null&&h==null||P(e,n,v,p,a,h)}function vm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],r=l.transferSize,i=l.initiatorType,o=l.duration;if(r&&o&&vm(i)){for(i=0,o=l.responseEnd,a+=1;a<t.length;a++){var s=t[a],u=s.startTime;if(u>o)break;var d=s.transferSize,v=s.initiatorType;d&&vm(v)&&(s=s.responseEnd,i+=d*(s<o?1:(o-u)/(s-u)))}if(--a,n+=8*(r+i)/(l.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var qc=null,Gc=null;function ai(e){return e.nodeType===9?e:e.ownerDocument}function bm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function gv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function hv(e,n,t,a){return t=ai(t).createElement(e),t[je]=a,t[dn]=n,Ve(t,e,n),ze(t),t}function Yc(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Lu=null;function L0(){var e=window.event;return e&&e.type==="popstate"?e===Lu?!1:(Lu=e,!0):(Lu=null,!1)}var Gd=typeof setTimeout=="function"?setTimeout:void 0,V0=typeof clearTimeout=="function"?clearTimeout:void 0,ym=typeof Promise=="function"?Promise:void 0,xm=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gd,U0=typeof queueMicrotask=="function"?queueMicrotask:typeof ym<"u"?function(e){return ym.resolve(null).then(e).catch(I0)}:Gd;function I0(e){setTimeout(function(){throw e})}function ca(e){return e==="head"}function wm(e,n){var t=n,a=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(l),Jl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Uu(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Uu(t);for(var r=t.firstChild;r;){var i=r.nextSibling,o=r.nodeName;r[pi]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=i}}else t==="body"&&Uu(e.ownerDocument.body);t=l}while(t);Jl(n)}function Nm(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function vv(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var l=a=0;l<n.length;l++){var r=n[l];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function bv(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function yv(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Zc(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return yv(n,t,e)}function q0(e){var n=e.getBoundingClientRect();n=new DOMRect(n.x+2e4,n.y+2e4,n.width,n.height);var t=getComputedStyle(e);return yv(n,t,e)}function G0(e){return e.documentElement.clientHeight}function Y0(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Z0(e,n,t,a,l,r,i,o,s){var u=n.nodeType===9?n:n.ownerDocument;try{var d=u.startViewTransition({update:function(){var p=u.defaultView,h=p.navigation&&p.navigation.transition,x=u.fonts.status;a();var w=[];if(x==="loaded"&&(G0(u),u.fonts.status==="loading"&&w.push(u.fonts.ready)),x=w.length,e!==null)for(var k=e.suspenseyImages,g=0,m=0;m<k.length;m++){var b=k[m];if(!b.complete){var y=b.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<p.innerHeight&&y.left<p.innerWidth){if(g+=zv(b),g>Do){w.length=x;break}b=new Promise(Y0.bind(b)),w.push(b)}}}if(0<w.length)return p=Promise.race([Promise.all(w),new Promise(function(T){return setTimeout(T,500)})]).then(l,l),(h?Promise.allSettled([h.finished,p]):p).then(r,r);if(l(),h)return h.finished.then(r,r);r()},types:t});u.__reactViewTransition=d;var v=[];return d.ready.then(function(){for(var p=u.documentElement.getAnimations({subtree:!0}),h=0;h<p.length;h++){var x=p[h],w=x.effect,k=w.pseudoElement;if(k!=null&&k.startsWith("::view-transition")){v.push(x),x=w.getKeyframes();for(var g=k=void 0,m=!0,b=0;b<x.length;b++){var y=x[b],T=y.width;if(k===void 0)k=T;else if(k!==T){m=!1;break}if(T=y.height,g===void 0)g=T;else if(g!==T){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&k!==void 0&&g!==void 0&&(w.setKeyframes(x),m=getComputedStyle(w.target,w.pseudoElement),m.width!==k||m.height!==g)&&(m=x[0],m.width=k,m.height=g,m=x[x.length-1],m.width=k,m.height=g,w.setKeyframes(x))}}i()},function(p){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{typeof p=="object"&&p!==null&&p.name==="InvalidStateError"&&(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null),p!==null&&s(p)}finally{a(),l(),i()}}),d.finished.finally(function(){for(var p=0;p<v.length;p++)v[p].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),o()}),d}catch{return a(),l(),i(),null}}function Aa(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Aa.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:te({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};Aa.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],l=0;l<t.length;l++){var r=t[l].effect;r!==null&&r.target===e&&r.pseudoElement===n&&a.push(t[l])}return a};Aa.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function xv(e){return{name:e,group:new Aa("group",e),imagePair:new Aa("image-pair",e),old:new Aa("old",e),new:new Aa("new",e)}}function Sn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Sn.prototype.addEventListener=function(e,n,t){var a=null,l=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(wv(r,e,n,t)===-1){var i=this,o=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(o=function(s){i.removeEventListener(e,n,t),typeof n=="function"?n.call(this,s):n.handleEvent(s)}),a!==null&&(l=i.removeEventListener.bind(i,e,n,t),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=Ql(t),r.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:o,cleanup:l}),cn(this._fragmentFiber.child,!1,Q0,e,o,a)}this._eventListeners=r}};function Q0(e,n,t,a){return Se(e).addEventListener(n,t,a),!1}Sn.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=wv(a,e,n,t),n!==-1)){var l=a[n];t=l.attachedListener;var r=l.cleanup;l=Ql(l.optionsOrUseCapture),cn(this._fragmentFiber.child,!1,X0,e,t,l),a.splice(n,1),r!==null&&r()}};function X0(e,n,t,a){return Se(e).removeEventListener(n,t,a),!1}function Ql(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Tm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function wv(e,n,t,a){if(e.length===0)return-1;a=Tm(a);for(var l=0;l<e.length;l++){var r=e[l];if(r.type===n&&r.listener===t&&Tm(r.optionsOrUseCapture)===a)return l}return-1}Sn.prototype.dispatchEvent=function(e){var n=Ia(this._fragmentFiber);if(n===null)return!0;n=Se(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var l=0;l<t.length;l++){var r=t[l];a.addEventListener(r.type,r.attachedListener,Ql(r.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(l=0;l<t.length;l++)r=t[l],a.removeEventListener(r.type,r.attachedListener,Ql(r.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Sn.prototype.focus=function(e){cn(this._fragmentFiber.child,!0,Nv,e,void 0,void 0)};function Nv(e,n){return e.tag===6?!1:(e=Se(e),r1(e,n))}Sn.prototype.focusLast=function(e){var n=[];cn(this._fragmentFiber.child,!0,Yd,n,void 0,void 0);for(var t=n.length-1;0<=t&&!Nv(n[t],e);t--);};function Yd(e,n){return n.push(e),!1}Sn.prototype.blur=function(){var e=Ia(this._fragmentFiber);e!==null&&(e=Se(e),e=ai(e).activeElement,e!==null&&cn(this._fragmentFiber.child,!1,K0,e,void 0,void 0))};function K0(e,n){return e.tag===6?!1:(e=Se(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Sn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),cn(this._fragmentFiber.child,!1,F0,e,void 0,void 0)};function F0(e,n){return e.tag===6||(e=Se(e),n.observe(e)),!1}Sn.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),cn(this._fragmentFiber.child,!1,J0,e,void 0,void 0);for(var t=n=0;t<In.length;t++){var a=In[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):In[n++]=a}In.length=n}};function J0(e,n){return e.tag===6||(e=Se(e),n.unobserve(e)),!1}var In=[],Vu=!1;function $0(e,n,t){In.push({fragmentInstance:e,observer:n,instance:t}),Vu||(Vu=!0,i1(function(){Vu=!1;var a=In;In=[];for(var l=0;l<a.length;l++){var r=a[l];r.observer.unobserve(r.instance)}}))}Sn.prototype.getClientRects=function(){var e=[];return cn(this._fragmentFiber.child,!1,P0,e,void 0,void 0),e};function P0(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=Se(e),n.push.apply(n,e.getClientRects());return!1}Sn.prototype.getRootNode=function(e){var n=Ia(this._fragmentFiber);return n===null?this:Se(n).getRootNode(e)};Sn.prototype.compareDocumentPosition=function(e){var n=Ia(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];cn(this._fragmentFiber.child,!1,Yd,t,void 0,void 0);var a=Se(n);if(t.length===0){if(t=a,nf(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var l=a=t.compareDocumentPosition(e);return t===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Ym(n)[1],t===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=Se(t).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=Se(t[0]),l=Se(t[t.length-1]);var r=nf(this._fragmentFiber)?n.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=n.compareDocumentPosition(e),o=l.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&r&&i&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||r&&l===e||s||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!r&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||W0(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function W0(e,n,t,a,l){var r=ka(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===n||r.alternate===n)){t=!0;break e}r=r.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=l.ownerDocument,l===r||l===r.documentElement||l===r.body;e:{for(r=n,n=Ia(n);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==n&&r.alternate!==n)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!r)&&!(n=r===t)&&(n=qu(t,r,tf),n===null?n=!1:(cn(n,!0,Ey,r,t),r=hl,hl=null,n=r!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!r)&&!(n=r===a)&&(n=qu(a,r,tf),n===null?n=!1:(cn(n,!0,Dy,r,a),r=hl,Iu=hl=null,n=r!==null)),n):!1}function Sm(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Sn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(N(566));var n=[];cn(this._fragmentFiber.child,!1,Yd,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Ym(this._fragmentFiber);if(a=t?a[1]||a[0]||Ia(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Se(a),Sm(e,t);return}if(a=Se(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var l=n[a];l.tag===6?(l=Se(l),Sm(l,t)):Se(l).scrollIntoView(e),a+=t?-1:1}};function e1(e,n){return e=Se(e),Tv(e,n),!1}function Tv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Sv(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];e.addEventListener(l.type,l.attachedListener,Ql(l.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){for(var i=0,o=0;o<In.length;o++){var s=In[o];(s.fragmentInstance!==n||s.observer!==r||s.instance!==e)&&(In[i++]=s)}In.length=i,r.observe(e)}),Tv(e,n))}function n1(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];e.removeEventListener(l.type,l.attachedListener,Ql(l.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){typeof r.rootMargin=="string"?$0(n,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Qc(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Qc(t),us(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function t1(e,n,t,a){for(;e.nodeType===1;){var l=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[pi])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var r=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Bn(e.nextSibling),e===null)break}return null}function a1(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Bn(e.nextSibling),e===null))return null;return e}function Cv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Bn(e.nextSibling),e===null))return null;return e}function Xc(e){return e.data==="$?"||e.data==="$~"}function Zd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function l1(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Bn(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Kc=null;function Cm(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Bn(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function km(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function r1(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function i1(e){xm(function(){xm(function(n){return e(n)})})}function kv(e,n,t){switch(n=ai(t),e){case"html":if(e=n.documentElement,!e)throw Error(N(452));return e;case"head":if(e=n.head,!e)throw Error(N(453));return e;case"body":if(e=n.body,!e)throw Error(N(454));return e;default:throw Error(N(451))}}function Av(e,n,t){for(var a in t){var l=t[a];t.hasOwnProperty(a)&&l!=null&&P(e,n,a,null,j0,l)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===tt&&(e.onclick=null),us(e)}function Uu(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);us(e)}var On=new Map,Am=new Set;function li(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var kt=Q.d;Q.d={f:o1,r:s1,D:u1,C:c1,L:d1,m:p1,X:m1,S:f1,M:g1};function o1(){var e=kt.f(),n=Ts();return e||n}function s1(e){var n=Pl(e);n!==null&&n.tag===5&&n.type==="form"?dh(n):kt.r(e)}var tr=typeof document>"u"?null:document;function Rv(e,n,t){var a=tr;if(a&&typeof n=="string"&&n){var l=Dn(n);l='link[rel="'+e+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),Am.has(l)||(Am.add(l),e={rel:e,crossOrigin:t,href:n},a.querySelector(l)===null&&(n=a.createElement("link"),Ve(n,"link",e),ze(n),a.head.appendChild(n)))}}function u1(e){kt.D(e),Rv("dns-prefetch",e,null)}function c1(e,n){kt.C(e,n),Rv("preconnect",e,n)}function d1(e,n,t){kt.L(e,n,t);var a=tr;if(a&&e&&n){var l='link[rel="preload"][as="'+Dn(n)+'"]';n==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+Dn(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+Dn(t.imageSizes)+'"]')):l+='[href="'+Dn(e)+'"]';var r=l;switch(n){case"style":r=Xl(e);break;case"script":r=ar(e)}if(!(On.has(r)||(e=te({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),On.set(r,e),a.querySelector(l)!==null||n==="style"&&a.querySelector(bi(r))||n==="script"&&a.querySelector(yi(r))))){var i=a.createElement("link");Ve(i,"link",e),n==="style"&&(i[_o]=!0,i.onload=i.onerror=function(){ag(i)}),ze(i),a.head.appendChild(i)}}}function p1(e,n){kt.m(e,n);var t=tr;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+Dn(a)+'"][href="'+Dn(e)+'"]',r=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=ar(e)}if(!On.has(r)&&(e=te({rel:"modulepreload",href:e},n),On.set(r,e),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(yi(r)))return}a=t.createElement("link"),Ve(a,"link",e),ze(a),t.head.appendChild(a)}}}function f1(e,n,t){kt.S(e,n,t);var a=tr;if(a&&e){var l=Rl(a).hoistableStyles,r=Xl(e);n=n||"default";var i=l.get(r);if(!i){var o={loading:0,preload:null};if(i=a.querySelector(bi(r)))o.loading=5;else{e=te({rel:"stylesheet",href:e,"data-precedence":n},t),(t=On.get(r))&&Qd(e,t);var s=i=a.createElement("link");ze(s),Ve(s,"link",e),s._p=new Promise(function(u,d){s.onload=u,s.onerror=d}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Ro(i,n,a)}i={type:"stylesheet",instance:i,count:1,state:o},l.set(r,i)}}}function m1(e,n){kt.X(e,n);var t=tr;if(t&&e){var a=Rl(t).hoistableScripts,l=ar(e),r=a.get(l);r||(r=t.querySelector(yi(l)),r||(e=te({src:e,async:!0},n),(n=On.get(l))&&Xd(e,n),r=t.createElement("script"),ze(r),Ve(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function g1(e,n){kt.M(e,n);var t=tr;if(t&&e){var a=Rl(t).hoistableScripts,l=ar(e),r=a.get(l);r||(r=t.querySelector(yi(l)),r||(e=te({src:e,async:!0,type:"module"},n),(n=On.get(l))&&Xd(e,n),r=t.createElement("script"),ze(r),Ve(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function Rm(e,n,t,a){var l=(l=Kt.current)?li(l):null;if(!l)throw Error(N(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Xl(t.href),n=Rl(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Xl(t.href);var r=Rl(l).hoistableStyles,i=r.get(e);if(i||(l=l.ownerDocument||l,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,i),(r=l.querySelector(bi(e)))?r._p||(i.instance=r,i.state.loading=5):(r=On.get(e),r||(r={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},On.set(e,r)),h1(l,e,r,i.state))),n&&a===null)throw Error(N(528,""));return i}if(n&&a!==null)throw Error(N(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=ar(t),n=Rl(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(N(444,e))}}function Xl(e){return'href="'+Dn(e)+'"'}function bi(e){return'link[rel="stylesheet"]['+e+"]"}function Ev(e){return te({},e,{"data-precedence":e.precedence,precedence:null})}function h1(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[_o]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[_o]=!0,n.onload=n.onerror=ag.bind(null,n),Ve(n,"link",t),ze(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function ar(e){return'[src="'+Dn(e)+'"]'}function yi(e){return"script[async]"+e}function Em(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Dn(t.href)+'"]');if(a)return n.instance=a,ze(a),a;var l=te({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),ze(a),Ve(a,"style",l),Ro(a,t.precedence,e),n.instance=a;case"stylesheet":l=Xl(t.href);var r=e.querySelector(bi(l));if(r)return n.state.loading|=4,n.instance=r,ze(r),r;a=Ev(t),(l=On.get(l))&&Qd(a,l),r=(e.ownerDocument||e).createElement("link"),ze(r);var i=r;return i._p=new Promise(function(o,s){i.onload=o,i.onerror=s}),Ve(r,"link",a),n.state.loading|=4,Ro(r,t.precedence,e),n.instance=r;case"script":return r=ar(t.src),(l=e.querySelector(yi(r)))?(n.instance=l,ze(l),l):(a=t,(l=On.get(r))&&(a=te({},t),Xd(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),ze(l),Ve(l,"link",a),e.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(N(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,Ro(a,t.precedence,e));return n.instance}function Ro(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,r=l,i=0;i<a.length;i++){var o=a[i];if(o.dataset.precedence===n)r=o;else if(r!==l)break}r?r.parentNode.insertBefore(e,r.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Qd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Xd(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Eo=null;function Dm(e,n,t){if(Eo===null){var a=new Map,l=Eo=new Map;l.set(t,a)}else l=Eo,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),l=0;l<t.length;l++){var r=t[l];if(!(r[pi]||r[je]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var i=r.getAttribute(n)||"";i=e+i;var o=a.get(i);o?o.push(r):a.set(i,[r])}}return a}function Fc(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function v1(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function zm(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Dv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function zv(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Mm(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=zv(n),e.suspenseyImages.push(n)),e=x1.bind(e),n.decode().then(e,e))}function b1(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=Xl(a.href),r=n.querySelector(bi(l));if(r){n=r._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ri.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=r,ze(r);return}r=n.ownerDocument||n,a=Ev(a),(l=On.get(l))&&Qd(a,l),r=r.createElement("link"),ze(r);var i=r;i._p=new Promise(function(o,s){i.onload=o,i.onerror=s}),Ve(r,"link",a),t.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=ri.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Do=0;function y1(e,n){return e.stylesheets&&e.count===0&&zo(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&zo(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+n);0<e.imgBytes&&Do===0&&(Do=62500*_0());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&zo(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Do?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function Mv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)zo(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function ri(){this.count--,Mv(this)}function x1(){this.imgCount--,Mv(this)}var is=null;function zo(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,is=new Map,n.forEach(w1,e),is=null,ri.call(e))}function w1(e,n){if(!(n.state.loading&4)){var t=is.get(e);if(t)var a=t.get(null);else{t=new Map,is.set(e,t);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<l.length;r++){var i=l[r];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(t.set(i.dataset.precedence,i),a=i)}a&&t.set(null,a)}l=n.instance,i=l.getAttribute("data-precedence"),r=t.get(i)||a,r===a&&t.set(null,l),t.set(i,l),this.count++,a=ri.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),r?r.parentNode.insertBefore(l,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),n.state.loading|=4}}var Kl={$$typeof:nt,Provider:null,Consumer:null,_currentValue:Ra,_currentValue2:Ra,_threadCount:0};function N1(e,n,t,a,l,r,i,o,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mu(0),this.hiddenUpdates=mu(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=r,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function Bv(e,n,t,a,l,r,i,o,s,u,d,v){return e=new N1(e,n,t,i,s,u,d,v,o),n=1,r===!0&&(n|=24),r=sn(3,null,null,n),e.current=r,r.stateNode=e,n=fd(),n.refCount++,e.pooledCache=n,n.refCount++,r.memoizedState={element:a,isDehydrated:t,cache:n},hd(r),e}function Ov(e){return e?(e=Sl,e):Sl}function jv(e,n,t,a,l,r){l=Ov(l),a.context===null?a.context=l:a.pendingContext=l,a=Jt(n),a.payload={element:t},r=r===void 0?null:r,r!==null&&(a.callback=r),t=$t(e,a,n),t!==null&&(un(t,e,n),_r(t,e,n))}function Bm(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Kd(e,n){Bm(e,n),(e=e.alternate)&&Bm(e,n)}function Hv(e){if(e.tag===13||e.tag===31){var n=Ya(e,67108864);n!==null&&un(n,e,67108864),Kd(e,67108864)}}function Om(e){if(e.tag===13||e.tag===31){var n=Nn();n=nd(n);var t=Ya(e,n);t!==null&&un(t,e,n),Kd(e,n)}}var Fl=!0;function T1(e,n,t,a){var l=B.T;B.T=null;var r=Q.p;try{Q.p=2,Fd(e,n,t,a)}finally{Q.p=r,B.T=l}}function S1(e,n,t,a){var l=B.T;B.T=null;var r=Q.p;try{Q.p=8,Fd(e,n,t,a)}finally{Q.p=r,B.T=l}}function Fd(e,n,t,a){if(Fl){var l=Jc(a);if(l===null)_u(e,n,a,os,t),jm(e,a);else if(k1(l,e,n,t,a))a.stopPropagation();else if(jm(e,a),n&4&&-1<C1.indexOf(e)){for(;l!==null;){var r=Pl(l);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var i=Ta(r.pendingLanes);if(i!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;i;){var s=1<<31-wn(i);o.entanglements[1]|=s,i&=~s}ut(r),(Z&6)===0&&(ns=yn()+500,vi(0,!1))}}break;case 31:case 13:o=Ya(r,2),o!==null&&un(o,r,2),Ts(),Kd(r,2)}if(r=Jc(a),r===null&&_u(e,n,a,os,t),r===l)break;l=r}l!==null&&a.stopPropagation()}else _u(e,n,a,null,t)}}function Jc(e){return e=ld(e),Jd(e)}var os=null;function Jd(e){if(os=null,e=ka(e),e!==null){var n=si(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Im(n),e!==null)return e;e=null}else if(t===31){if(e=qm(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return os=e,null}function _v(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Vy()){case Km:return 2;case Fm:return 8;case Ho:case Uy:return 32;case Jm:return 268435456;default:return 32}default:return 32}}var $c=!1,na=null,ta=null,aa=null,ii=new Map,oi=new Map,It=[],C1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jm(e,n){switch(e){case"focusin":case"focusout":na=null;break;case"dragenter":case"dragleave":ta=null;break;case"mouseover":case"mouseout":aa=null;break;case"pointerover":case"pointerout":ii.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":oi.delete(n.pointerId)}}function kr(e,n,t,a,l,r){return e===null||e.nativeEvent!==r?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:r,targetContainers:[l]},n!==null&&(n=Pl(n),n!==null&&Hv(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function k1(e,n,t,a,l){switch(n){case"focusin":return na=kr(na,e,n,t,a,l),!0;case"dragenter":return ta=kr(ta,e,n,t,a,l),!0;case"mouseover":return aa=kr(aa,e,n,t,a,l),!0;case"pointerover":var r=l.pointerId;return ii.set(r,kr(ii.get(r)||null,e,n,t,a,l)),!0;case"gotpointercapture":return r=l.pointerId,oi.set(r,kr(oi.get(r)||null,e,n,t,a,l)),!0}return!1}function Lv(e){var n=ka(e.target);if(n!==null){var t=si(n);if(t!==null){if(n=t.tag,n===13){if(n=Im(t),n!==null){e.blockedOn=n,of(e.priority,function(){Om(t)});return}}else if(n===31){if(n=qm(t),n!==null){e.blockedOn=n,of(e.priority,function(){Om(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Mo(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Jc(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);ec=a,t.target.dispatchEvent(a),ec=null}else return n=Pl(t),n!==null&&Hv(n),e.blockedOn=t,!1;n.shift()}return!0}function Hm(e,n,t){Mo(e)&&t.delete(n)}function A1(){$c=!1,na!==null&&Mo(na)&&(na=null),ta!==null&&Mo(ta)&&(ta=null),aa!==null&&Mo(aa)&&(aa=null),ii.forEach(Hm),oi.forEach(Hm)}function po(e,n){e.blockedOn===n&&(e.blockedOn=null,$c||($c=!0,Ce.unstable_scheduleCallback(Ce.unstable_NormalPriority,A1)))}var fo=null;function _m(e){fo!==e&&(fo=e,Ce.unstable_scheduleCallback(Ce.unstable_NormalPriority,function(){fo===e&&(fo=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],l=e[n+2];if(typeof a!="function"){if(Jd(a||t)===null)continue;break}var r=Pl(t);r!==null&&(e.splice(n,3),n-=3,hc(r,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function Jl(e){function n(s){return po(s,e)}na!==null&&po(na,e),ta!==null&&po(ta,e),aa!==null&&po(aa,e),ii.forEach(n),oi.forEach(n);for(var t=0;t<It.length;t++){var a=It[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<It.length&&(t=It[0],t.blockedOn===null);)Lv(t),t.blockedOn===null&&It.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],r=t[a+1],i=l[dn]||null;if(typeof r=="function")i||_m(t);else if(i){var o=null;if(r&&r.hasAttribute("formAction")){if(l=r,i=r[dn]||null)o=i.formAction;else if(Jd(l)!==null)continue}else o=i.action;typeof o=="function"?t[a+1]=o:(t.splice(a,3),a-=3),_m(t)}}}function Vv(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(i){return l=i})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function $d(e){this._internalRoot=e}ks.prototype.render=$d.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(N(409));var t=n.current,a=Nn();jv(t,a,e,n,null,null)};ks.prototype.unmount=$d.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;jv(e.current,2,null,e,null,null),Ts(),n[$l]=null}};function ks(e){this._internalRoot=e}ks.prototype.unstable_scheduleHydration=function(e){if(e){var n=tg();e={blockedOn:null,target:e,priority:n};for(var t=0;t<It.length&&n!==0&&n<It[t].priority;t++);It.splice(t,0,e),t===0&&Lv(e)}};var Lm=Vm.version;if(Lm!=="19.3.1")throw Error(N(527,Lm,"19.3.1"));Q.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(N(188)):(e=Object.keys(e).join(","),Error(N(268,e)));return e=Ry(n),e=e!==null?Gm(e):null,e=e===null?null:e.stateNode,e};var R1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ar=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ar.isDisabled&&Ar.supportsFiber))try{ui=Ar.inject(R1),xn=Ar}catch{}var Ar;As.createRoot=function(e,n){if(!Um(e))throw Error(N(299));var t=!1,a="",l=yh,r=xh,i=wh;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),n=Bv(e,1,!1,null,null,t,a,null,l,r,i,Vv),e[$l]=n.current,qd(e),new $d(n)};As.hydrateRoot=function(e,n,t){if(!Um(e))throw Error(N(299));var a=!1,l="",r=yh,i=xh,o=wh,s=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),n=Bv(e,1,!0,n,t??null,a,l,s,r,i,o,Vv),n.context=Ov(null),t=n.current,a=Nn(),a=nd(a),l=Jt(a),l.callback=null,$t(t,l,a),t=a,n.current.lanes=t,di(n,t),ut(n),e[$l]=n.current,qd(e),new ks(n)};As.version="19.3.1"});var Gv=Kn((ON,qv)=>{"use strict";function Iv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Iv)}catch(e){console.error(e)}}Iv(),qv.exports=Uv()});var Zv=Kn(Rs=>{"use strict";var E1=Symbol.for("react.transitional.element"),D1=Symbol.for("react.fragment");function Yv(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var l in n)l!=="key"&&(t[l]=n[l])}else t=n;return n=t.ref,{$$typeof:E1,type:e,key:a,ref:n!==void 0?n:null,props:t}}Rs.Fragment=D1;Rs.jsx=Yv;Rs.jsxs=Yv});var R=Kn((LN,Qv)=>{"use strict";Qv.exports=Zv()});var rl=C(Ne(),1),Pb=C(Gv(),1);var We=[{slug:"button",name:"Button",category:"Foundation",summary:"Six variants, three sizes, a loading state and a link-safe class helper.",overview:"The primary action element. Every variant is built from the design tokens, so it follows the theme without extra work. Use `buttonStyles()` when the action is a link and you want the same look on an <a> or Next.js <Link>.",whenToUse:["One primary action per view; everything else is outline or ghost.","Form submits, dialog confirmations and navigation that must look like a button."],angularFile:"button.component.ts",exports:["Button","buttonStyles"],props:[{name:"variant",type:"'primary' | 'secondary' | 'outline' | 'ghost' | 'accent' | 'danger'",defaultValue:"'primary'",description:"Visual style."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Padding and text size."},{name:"loading",type:"boolean",defaultValue:"false",description:"Shows a spinner and blocks clicks."},{name:"disabled",type:"boolean",defaultValue:"false",description:"Native disabled state, dimmed to 50%."},{name:"...props",type:"ButtonHTMLAttributes",description:"Everything else goes to the underlying <button> \u2014 onClick, type, aria-*."}],accessibility:["Renders a real <button>, so Enter and Space work by default.","focus-visible ring is 2px with an offset, visible on both themes.","aria-busy is set while loading; the spinner is aria-hidden so it is not announced."]},{slug:"badge",name:"Badge",category:"Foundation",summary:"Small status label with seven tones and an optional dot.",overview:"Use a badge for state that belongs to an item \u2014 plan, status, category, count. It is not a button and should never be the only way to see important information.",whenToUse:['Status next to a heading: "Active", "Draft", "Paid".',"Category or plan labels on cards and table rows."],angularFile:"badge.component.ts",exports:["Badge"],props:[{name:"variant",type:"'default' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'outline'",defaultValue:"'default'",description:"Tone of the badge."},{name:"dot",type:"boolean",defaultValue:"false",description:"Adds a leading status dot in the current colour."}],accessibility:["Text carries the meaning; colour is decorative reinforcement only.","Do not rely on the dot alone \u2014 pair it with a word."]},{slug:"card",name:"Card",category:"Foundation",summary:"Surface with header, title, description, content and footer parts.",overview:"The container used across the site for features, pricing and project tiles. `interactive` adds the hover lift for cards that link somewhere; leave it off for static content so the page does not suggest a click that does nothing.",whenToUse:["Grouping related content that can be scanned as one unit.","Grids of features, plans, products or projects."],angularFile:"card.component.ts",exports:["Card","CardHeader","CardTitle","CardDescription","CardContent","CardFooter"],props:[{name:"interactive",type:"boolean",defaultValue:"false",description:"Hover lift and border highlight."},{name:"...props",type:"HTMLAttributes<HTMLDivElement>",description:"Passed to the outer div."}],accessibility:["Card is a plain div \u2014 keep the heading inside it a real heading (h2/h3) to preserve the outline.","If the whole card is a link, wrap the title in the anchor rather than making the div clickable."]},{slug:"alert",name:"Alert",category:"Feedback",summary:"Inline message with info, success, warning and danger tones.",overview:"For messages that belong in the flow of the page: form-level errors, billing warnings, empty-state explanations. For anything that interrupts, use Dialog instead.",whenToUse:["Validation summary at the top of a form.","A short, persistent note next to the thing it is about."],angularFile:"alert.component.ts",exports:["Alert","AlertTitle","AlertDescription"],props:[{name:"variant",type:"'info' | 'success' | 'warning' | 'danger'",defaultValue:"'info'",description:"Tone and icon."},{name:"icon",type:"boolean",defaultValue:"true",description:"Set to false to hide the leading icon."}],accessibility:['Danger alerts get role="alert" and are announced immediately; the other tones use role="status" (polite).',"The icon is aria-hidden \u2014 the title text must say what happened."]},{slug:"avatar",name:"Avatar",category:"Foundation",summary:"Image with an initials fallback and an optional status dot.",overview:"Falls back to initials when no image is set or the image fails to load, so a broken URL never leaves a hole in the layout. Sizes are fixed so rows of avatars stay aligned.",whenToUse:["Account menus, comments, assignee columns, team lists.","Anything where a person is identified repeatedly."],client:!0,angularFile:"avatar.component.ts",exports:["Avatar"],props:[{name:"src",type:"string",description:"Image URL. Falls back to initials when empty or on error."},{name:"name",type:"string",description:"Full name; the first two words become the initials."},{name:"alt",type:"string",description:"Alt text. Defaults to the name."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"32px, 40px or 56px."},{name:"tone",type:"'primary' | 'accent' | 'muted'",defaultValue:"'primary'",description:"Background tone of the initials fallback."},{name:"status",type:"'online' | 'away' | 'offline'",description:"Adds a status dot with a surface ring."}],accessibility:["The image gets an alt attribute from `alt` or `name`.","The initials are hidden from screen readers when a name is provided, so the name is not read twice.","The status dot carries an aria-label \u2014 do not use it as the only status indicator."]},{slug:"separator",name:"Separator",category:"Foundation",summary:"Horizontal or vertical rule, optionally with a centred label.",overview:'A hairline in the border colour. The labelled form is for splitting two groups of actions or two sign-in options ("or").',whenToUse:["Between groups of fields in a long form.",'Between "continue with email" and OAuth buttons.'],angularFile:"separator.component.ts",exports:["Separator"],props:[{name:"orientation",type:"'horizontal' | 'vertical'",defaultValue:"'horizontal'",description:"Direction of the rule."},{name:"label",type:"string",description:"Centred label; only used for horizontal separators."}],accessibility:['Renders role="separator" with the matching aria-orientation.']},{slug:"input",name:"Input",category:"Forms",summary:"Text field with focus ring, error state and optional inline icons.",overview:"A styled native input \u2014 no wrapper state, no custom keyboard handling. Pair it with Label and a helper line, and use `invalid` to paint the error state and set aria-invalid together.",whenToUse:["Single-line text, email, password, search and tel fields.","Anywhere a native input is enough \u2014 which is most of the time."],angularFile:"input.component.ts",exports:["Input"],props:[{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring; sets aria-invalid."},{name:"startIcon",type:"ReactNode",description:"Rendered inside the field, left of the text."},{name:"endIcon",type:"ReactNode",description:"Rendered inside the field, right of the text."},{name:"...props",type:"InputHTMLAttributes",description:"type, placeholder, value, onChange and so on."}],accessibility:["Always connect a <Label htmlFor> and, for errors, a line with aria-describedby.","aria-invalid is set automatically when `invalid` is true.","The focus ring is 2px and never removed."]},{slug:"textarea",name:"Textarea",category:"Forms",summary:"Multi-line field that resizes vertically but not horizontally.",overview:"Same visual language as Input, with `resize-y` so a long message cannot break the layout by dragging sideways.",whenToUse:["Messages, notes, descriptions, anything longer than one line."],angularFile:"textarea.component.ts",exports:["Textarea"],props:[{name:"rows",type:"number",defaultValue:"4",description:"Initial visible height."},{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring."},{name:"...props",type:"TextareaHTMLAttributes",description:"Passed to the textarea."}],accessibility:["Pair with a Label and describe limits in visible text, not only in maxlength.","aria-invalid is set when `invalid` is true."]},{slug:"select",name:"Select",category:"Forms",summary:"Styled native select \u2014 mobile pickers and keyboard support included.",overview:"Deliberately a native <select>. It submits with forms, opens the OS picker on mobile and needs no focus trap. For filtering with search, use a command palette pattern instead.",whenToUse:["Five or more mutually exclusive options.","Country, plan, category, sort order."],angularFile:"select.component.ts",exports:["Select"],props:[{name:"options",type:"SelectOption[]",description:"label / value / disabled objects."},{name:"placeholder",type:"string",description:"Rendered as an empty first option."},{name:"invalid",type:"boolean",defaultValue:"false",description:"Error border and ring."},{name:"...props",type:"SelectHTMLAttributes",description:"value, onChange, name, required."}],accessibility:["Native select: arrow keys, type-ahead and screen reader support come from the browser.","The chevron is aria-hidden and pointer-events-none so it never blocks the click."]},{slug:"switch",name:"Switch",category:"Forms",summary:"On/off toggle that applies immediately, with label and description.",overview:"Use a switch for settings that take effect as soon as they are flipped. If the change needs a Save button, use a checkbox instead \u2014 the control should match the behaviour.",whenToUse:["Preferences: notifications, dark mode, auto-renew.","Admin toggles where the change is applied instantly."],client:!0,angularFile:"switch.component.ts",exports:["Switch"],props:[{name:"checked",type:"boolean",description:"Controlled value."},{name:"defaultChecked",type:"boolean",defaultValue:"false",description:"Uncontrolled initial value."},{name:"onCheckedChange",type:"(checked: boolean) => void",description:"Fires with the next value."},{name:"label",type:"string",description:"Visible label next to the control."},{name:"description",type:"string",description:"Muted second line."},{name:"size",type:"'sm' | 'md'",defaultValue:"'md'",description:"Track and knob size."}],accessibility:['role="switch" with aria-checked, so screen readers announce on/off rather than pressed.',"Reachable and operable with Space and Enter; the focus ring is visible.","The label is rendered outside the button \u2014 pass aria-label if you use the control without a visible label."]},{slug:"checkbox",name:"Checkbox",category:"Forms",summary:"Custom-painted checkbox with label, description and indeterminate state.",overview:'A real <input type="checkbox"> with `appearance-none` and a painted tick, so forms, labels and keyboard behaviour keep working while the look matches the theme. `indeterminate` is for "select all" headers.',whenToUse:["Multi-select lists and filters.",'Consent and "remember me" rows where nothing happens until submit.'],client:!0,angularFile:"checkbox.component.ts",exports:["Checkbox"],props:[{name:"label",type:"string",description:"Clickable label text."},{name:"description",type:"string",description:"Muted second line."},{name:"indeterminate",type:"boolean",defaultValue:"false",description:"Shows a dash instead of a tick."},{name:"...props",type:"InputHTMLAttributes",description:"checked, defaultChecked, onChange, name, value."}],accessibility:["Native checkbox semantics are preserved \u2014 no ARIA to get wrong.","The label is tied to the input with htmlFor/id generated by useId.","The tick SVG is aria-hidden; state is exposed by the input itself."]},{slug:"label",name:"Label",category:"Forms",summary:"Form label with a required marker and an optional right-side hint.",overview:"A small component that keeps every field label consistent: same size, same weight, required asterisk in the danger colour, and a muted hint aligned to the right.",whenToUse:["Every form field.","Section labels inside long forms."],angularFile:"label.component.ts",exports:["Label"],props:[{name:"required",type:"boolean",defaultValue:"false",description:"Appends a red asterisk."},{name:"hint",type:"string",description:"Muted text aligned to the right."},{name:"htmlFor",type:"string",description:"Id of the field it labels."}],accessibility:["Always point htmlFor at the field id.","The asterisk is aria-hidden \u2014 also set `required` on the input so assistive tech knows."]},{slug:"accordion",name:"Accordion",category:"Navigation",summary:"Collapsible panels, single or multiple open, with proper ARIA wiring.",overview:"Each trigger is a real button with aria-expanded and aria-controls pointing at the panel. Panels use the `hidden` attribute rather than max-height animation, so collapsed content is genuinely removed from the accessibility tree and from find-in-page.",whenToUse:["FAQ sections and long policy pages.","Progressive disclosure of secondary detail inside a form."],client:!0,angularFile:"accordion.component.ts",exports:["Accordion","AccordionItem"],props:[{name:"type",type:"'single' | 'multiple'",defaultValue:"'single'",description:"Whether several panels can stay open."},{name:"defaultValue",type:"string | string[]",description:"Panel value(s) open on first render."},{name:"value / onValueChange",type:"string | string[] / (value: string[]) => void",description:"Controlled mode."},{name:"title",type:"ReactNode",description:"AccordionItem: trigger text."},{name:"subtitle",type:"string",description:"AccordionItem: muted second line in the trigger."},{name:"disabled",type:"boolean",defaultValue:"false",description:"AccordionItem: blocks the trigger."}],accessibility:['Trigger is a <button> with aria-expanded; panel has role="region" and a generated id.',"Collapsed panels are hidden, so they are skipped by screen readers and page search.","The chevron rotates but is decorative \u2014 state is conveyed by aria-expanded."]},{slug:"tabs",name:"Tabs",category:"Navigation",summary:"Segmented control that swaps one panel of content for another.",overview:"Built on the tablist / tab / tabpanel pattern with roving tabindex: only the active tab is in the tab order, and inactive panels are not rendered at all.",whenToUse:["Two to five views of the same object (Overview, Billing, Team).","Switching code samples by language."],client:!0,angularFile:"tabs.component.ts",exports:["Tabs","TabsList","TabsTrigger","TabsContent"],props:[{name:"defaultValue",type:"string",description:"Active tab on first render."},{name:"value / onValueChange",type:"string / (value: string) => void",description:"Controlled mode."},{name:"value",type:"string",description:"TabsTrigger / TabsContent: the tab this element belongs to."}],accessibility:['role="tablist" / "tab" / "tabpanel" with aria-selected and aria-controls.',"Roving tabindex keeps Tab moving between groups, not between tabs.","Add arrow-key handling if your tabs are the main navigation of a page."]},{slug:"dialog",name:"Dialog",category:"Feedback",summary:"Modal with backdrop, Escape to close and scroll lock.",overview:"A focused interruption: confirmations, short forms, destructive actions. It locks body scroll while open, closes on Escape or backdrop click, and moves focus into the panel. For side panels use a Sheet pattern instead.",whenToUse:["Destructive confirmations.","Short forms that should not lose the page context."],client:!0,angularFile:"dialog.component.ts",exports:["Dialog","DialogTrigger","DialogContent","DialogHeader","DialogTitle","DialogDescription","DialogFooter","DialogClose"],props:[{name:"open / defaultOpen / onOpenChange",type:"boolean / boolean / (open: boolean) => void",description:"Controlled or uncontrolled visibility."},{name:"dismissOnBackdrop",type:"boolean",defaultValue:"true",description:"DialogContent: close when the backdrop is clicked."},{name:"className",type:"string",description:"Width and padding of the panel."}],notes:["This implementation focuses the panel but does not trap Tab inside it. If your dialog has many focusable elements, add a focus trap (or use <dialog> with showModal) before shipping."],accessibility:['role="dialog" and aria-modal="true", labelled by DialogTitle through a generated id.',"Escape closes it; the close button has an aria-label.","Body scroll is restored on unmount."]},{slug:"tooltip",name:"Tooltip",category:"Feedback",summary:"CSS-only hint on hover and keyboard focus \u2014 no JavaScript state.",overview:"A span with a group-hover and group-focus-within reveal. Because it is CSS only, it costs nothing at runtime and works inside server components. It is a hint, never the only place information exists.",whenToUse:["Naming an icon-only button.","Explaining a truncated value or a disabled action."],angularFile:"tooltip.directive.ts",exports:["Tooltip"],props:[{name:"label",type:"string",description:"Tooltip text. Keep it to one line."},{name:"side",type:"'top' | 'bottom' | 'left' | 'right'",defaultValue:"'top'",description:"Placement relative to the child."},{name:"children",type:"ReactElement",description:"A single focusable element."}],accessibility:["Shows on :focus-within, so keyboard users get it too.",'role="tooltip" on the bubble.',"Never put essential information only in a tooltip \u2014 touch devices cannot hover."]},{slug:"table",name:"Table",category:"Data",summary:"Semantic table with sticky-looking header, row hover and horizontal scroll.",overview:"Thin wrappers over the real table elements so headers, captions and row semantics survive. The outer div scrolls horizontally on small screens instead of squashing the columns.",whenToUse:["Comparable records: invoices, users, plans, runs.","Anything with more than three columns of the same type."],angularFile:"table.component.ts",exports:["Table","TableHeader","TableBody","TableRow","TableHead","TableCell","TableCaption"],props:[{name:"className",type:"string",description:"Merged onto the element for column widths and alignment."},{name:"...props",type:"HTMLAttributes",description:"Standard table attributes."}],accessibility:["Real <table>/<thead>/<th> structure \u2014 use TableHead for header cells, never styled divs.","Add TableCaption or an aria-label so the table has a name.","Horizontal scrolling keeps the DOM order intact for screen readers."]},{slug:"progress",name:"Progress",category:"Feedback",summary:"Determinate bar with five tones and an optional value label.",overview:"Shows how far along a known-length task is: uploads, onboarding, quota usage. For unknown duration, use Skeleton or a spinner instead.",whenToUse:["File uploads and multi-step wizards.","Quota and usage meters."],angularFile:"progress.component.ts",exports:["Progress"],props:[{name:"value",type:"number",description:"Current value, clamped to 0\u2026max."},{name:"max",type:"number",defaultValue:"100",description:"Upper bound."},{name:"tone",type:"'primary' | 'accent' | 'success' | 'warning' | 'danger'",defaultValue:"'primary'",description:"Bar colour."},{name:"showValue",type:"boolean",defaultValue:"false",description:"Shows the percentage on the right."},{name:"label",type:"string",description:"Visible label and accessible name."},{name:"size",type:"'sm' | 'md'",defaultValue:"'md'",description:"Bar height."}],accessibility:['role="progressbar" with aria-valuenow / valuemin / valuemax.',"Give it a label \u2014 a bare bar tells a screen reader user nothing."]},{slug:"skeleton",name:"Skeleton",category:"Feedback",summary:"Loading placeholder with block, text, circle and card shapes.",overview:"Match the skeleton to the shape of the content that is coming, so the layout does not jump when data arrives. Prefer a skeleton over a spinner when the final layout is known.",whenToUse:["First load of a card, table or profile block.","Anywhere layout shift would be visible."],angularFile:"skeleton.component.ts",exports:["Skeleton","SkeletonText"],props:[{name:"variant",type:"'block' | 'text' | 'circle' | 'card'",defaultValue:"'block'",description:"Preset shape."},{name:"lines",type:"number",description:"SkeletonText: number of text lines."},{name:"className",type:"string",description:"Override width and height."}],accessibility:["aria-hidden on every placeholder, so screen readers skip the noise.",'Announce loading state in text once per region, e.g. aria-live="polite" "Loading invoices\u2026".']},{slug:"text-input",name:"Text Input",category:"Forms",summary:"Text field with character filtering, casing transforms, a counter and a clear button.",overview:'The field you reach for most often. `allowed` drops characters that should never reach your state (letters only for a name, digits only for a PIN), and `transform` fixes casing as the user types \u2014 so "vivek chaudhary" becomes "Vivek Chaudhary" without a separate cleanup pass. Everything else is the same visual language as Input, with label, hint and error built in.',whenToUse:['Names and places: allowed="alpha" with transform="capitalize-words".','Codes, PINs and OTPs: allowed="digits" with maxLength and showCount.',"Any text field that also needs a label, a helper line and an error message in one component."],client:!0,angularFile:"text-input.component.ts",exports:["TextInput"],props:[{name:"label / hint / error",type:"string",description:"Built-in field chrome. Error also switches the control to its invalid style."},{name:"allowed",type:"'any' | 'alpha' | 'alphanumeric' | 'digits'",defaultValue:"'any'",description:"Characters kept while typing."},{name:"transform",type:"'none' | 'upper' | 'lower' | 'capitalize-words' | 'trim'",defaultValue:"'none'",description:"Casing applied on every keystroke."},{name:"value / defaultValue / onValueChange",type:"string / string / (value: string) => void",description:"Controlled or uncontrolled. The callback always receives the cleaned value."},{name:"maxLength / showCount",type:"number / boolean",description:'Hard limit, and an optional "12 / 60" counter.'},{name:"clearable",type:"boolean",defaultValue:"false",description:"Adds a clear button once there is a value."},{name:"size",type:"'sm' | 'md' | 'lg'",defaultValue:"'md'",description:"Control height and text size."}],accessibility:['The label is tied to the input with a generated id; the error line is announced with role="alert".',"aria-invalid is set from `error` or `invalid` \u2014 no need to remember it separately.","Filtering happens on input, so the value never briefly contains characters you would have to reject later."]},{slug:"number-input",name:"Number Input",category:"Forms",summary:"Integer or float field with min/max clamping, decimals, steppers and grouped thousands.",overview:'Keeps the raw string while you type \u2014 so "12.", "-" and "0.5" are all typeable \u2014 then normalises on blur: clamps to min/max, rounds to the number of decimals you asked for, and re-groups thousands. `decimals={0}` is an integer field, `decimals={2}` a float field. Arrow keys and the optional stepper buttons move by `step`.',whenToUse:["Quantities and counts: decimals={0}, min={0}, stepper.","Rates, weights and measurements: decimals={2} or {3}.","Large figures where grouping helps: thousandSeparator with Indian grouping."],client:!0,angularFile:"number-input.component.ts",exports:["NumberInput"],props:[{name:"decimals",type:"number",defaultValue:"0",description:"Digits after the point. 0 makes it an integer field."},{name:"min / max",type:"number",description:"Bounds applied on blur and to the stepper."},{name:"step",type:"number",defaultValue:"1",description:"Amount added by the stepper buttons and arrow keys."},{name:"allowNegative",type:"boolean",defaultValue:"false",description:"Allows a leading minus."},{name:"thousandSeparator / indianGrouping",type:"boolean / boolean",defaultValue:"false / true",description:"Groups digits while the field is not focused."},{name:"stepper",type:"boolean",defaultValue:"false",description:"Shows \u2212 and + buttons."},{name:"prefix / suffix",type:"string",description:'Unit shown inside the field, e.g. "kg" or "%".'},{name:"onValueChange",type:"(value: number | null) => void",description:"Receives a number, or null when the field is empty."}],accessibility:['inputMode="numeric" or "decimal" opens the right keypad on mobile.',"Arrow Up and Arrow Down step the value, matching native number inputs.",'Stepper buttons are tabindex="-1" so they do not add two stops to the tab order.'],notes:['The value is only clamped on blur, so typing "150" into a max-100 field is not fought keystroke by keystroke.']},{slug:"currency-input",name:"Currency Input",category:"Forms",summary:"Money field \u2014 two decimals, grouped thousands and a currency symbol.",overview:"A NumberInput with the settings that are almost always right for money: two decimals, Indian grouping, no negatives, and the symbol rendered inside the field. Pass `symbol` for a different currency and `allowNegative` for refunds or adjustments.",whenToUse:["Invoice amounts, salaries, budgets and expense lines.","Anywhere a plain number field would let someone type three decimals or a stray letter."],client:!0,angularFile:"currency-input.component.ts",exports:["CurrencyInput"],props:[{name:"symbol",type:"string",defaultValue:"'\u20B9'",description:"Currency symbol shown inside the field."},{name:"decimals",type:"number",defaultValue:"2",description:"Digits after the decimal point."},{name:"allowNegative",type:"boolean",defaultValue:"false",description:"Allows a minus for refunds and adjustments."},{name:"label / hint / error",type:"string",description:"Inherited from NumberInput."},{name:"onValueChange",type:"(value: number | null) => void",description:"Receives the parsed amount."}],accessibility:["The symbol is decorative; the accessible name comes from the label.","Grouped thousands are only shown while the field is blurred, so the caret never jumps mid-typing."]},{slug:"phone-input",name:"Phone Input",category:"Forms",summary:"Ten-digit mobile field with a country code and live grouping.",overview:"Digits only, capped at ten, shown as 98765 43210 while typing, with the country code as a fixed prefix. The value handed back is the raw ten digits \u2014 what a backend usually stores \u2014 while the display stays readable.",whenToUse:["Sign-up, OTP and enquiry forms for Indian numbers.","Anywhere a phone number is captured and later used for SMS."],client:!0,angularFile:"phone-input.component.ts",exports:["PhoneInput"],props:[{name:"countryCode",type:"string",defaultValue:"'+91'",description:"Prefix shown on the left."},{name:"length",type:"number",defaultValue:"10",description:"Digits accepted after the prefix."},{name:"value / defaultValue / onValueChange",type:"string / string / (digits: string) => void",description:"The callback receives ten raw digits."},{name:"label / hint / error",type:"string",description:"Built-in field chrome."}],accessibility:['type="tel" and inputMode="numeric" give the phone keypad and the right autofill.',"The country code is plain text next to the field, so screen readers read it once."]},{slug:"password-input",name:"Password Input",category:"Forms",summary:"Password field with a show/hide toggle and an optional strength meter.",overview:"A password field that lets people check what they typed, which is the single biggest cause of failed sign-ups. The strength meter is a hint computed from length and character variety \u2014 it is not a policy, and the real rules belong on the server.",whenToUse:["Sign-in and sign-up forms.","Password reset, where a visible toggle matters most."],client:!0,angularFile:"password-input.component.ts",exports:["PasswordInput"],props:[{name:"showStrength",type:"boolean",defaultValue:"false",description:"Shows a five-step strength meter under the field."},{name:"autoComplete",type:"string",defaultValue:"'current-password'",description:'Use "new-password" on sign-up so managers offer a generated password.'},{name:"value / defaultValue / onValueChange",type:"string / string / (value: string) => void",description:"Controlled or uncontrolled."},{name:"label / hint / error",type:"string",description:"Built-in field chrome."}],accessibility:["The toggle is a button with aria-pressed and a label that changes between Show and Hide.","The strength meter is decorative; the text label carries the meaning."],notes:["The meter is a heuristic. Enforce length, breach checks and reuse rules on the server."]},{slug:"dropdown-menu",name:"Dropdown Menu",category:"Navigation",summary:"Action menu with sections, shortcuts, destructive items and keyboard support.",overview:'A small menu anchored to a trigger: row actions in a table, an account menu, a "more" button. Items can be plain actions, links or destructive actions, and can be grouped under headings with dividers. Escape closes it, arrow keys move between items, and a click outside dismisses it.',whenToUse:["Row actions in a table when there are more than two.","Account and settings menus in a header.",'Any "More" button that would otherwise become a row of links.'],client:!0,angularFile:"dropdown-menu.component.ts",exports:["DropdownMenu"],props:[{name:"trigger",type:"ReactElement",description:"The element that opens the menu. Receives the click handler and ARIA attributes."},{name:"items",type:"DropdownItem[]",description:"Flat list: label, onClick, href, icon, danger, disabled, separatorBefore, shortcut."},{name:"sections",type:"DropdownSection[]",description:"Grouped items with an optional heading."},{name:"align",type:"'start' | 'end'",defaultValue:"'end'",description:"Which edge of the trigger the menu lines up with."},{name:"width",type:"string",defaultValue:"'w-52'",description:"Tailwind width class for the panel."}],accessibility:['role="menu" / role="menuitem" with aria-haspopup and aria-expanded on the trigger.',"Escape closes the menu; Arrow Up and Arrow Down cycle through the enabled items.","Disabled items stay in the DOM with aria-disabled so the menu does not reflow."]},{slug:"data-table",name:"Data Table",category:"Data",summary:"Table driven by columns and rows, with sorting, paging, loading rows and a row-action menu.",overview:"Pass `columns` and `data` and you get a table: headers, alignment, currency and date formatting, badges, click-to-sort, client-side paging, skeleton rows while loading and an empty state. Add `actions` and the last column is built for you \u2014 inline buttons for one or two actions, a dropdown menu for more. When you need markup the props cannot express, `render` per column or the plain Table primitives are still there.",whenToUse:["Any list of records with more than three comparable fields.","Admin screens where rows need edit, view and delete actions.","Screens that load data, where skeleton rows avoid a layout jump."],client:!0,angularFile:"data-table.component.ts",exports:["DataTable"],props:[{name:"columns",type:"DataTableColumn[]",description:"key, header, align, width, sortable, type (text | number | currency | date | badge), render, badgeTones, hideBelow."},{name:"data",type:"T[]",description:"Row objects. Keys in `columns` are read from these."},{name:"rowKey",type:"string | (row: T) => string | number",description:"Stable key per row; falls back to the index."},{name:"actions",type:"DataTableAction[]",description:"label, onClick(row), icon, danger, disabled(row), hidden(row)."},{name:"actionsVariant",type:"'auto' | 'inline' | 'menu'",defaultValue:"'auto'",description:"Buttons for 1\u20132 actions, a menu beyond that."},{name:"renderActions",type:"(row: T) => ReactNode",description:"Replaces the whole actions cell."},{name:"sortable / defaultSort",type:"boolean / { key, direction }",description:"Enables click-to-sort on columns marked sortable."},{name:"pageSize",type:"number",description:'Client-side paging with a "showing x\u2013y of n" footer.'},{name:"loading / loadingRows / empty",type:"boolean / number / ReactNode",description:"Skeleton rows, and what to show when there are no records."},{name:"striped / dense / hoverable / stickyHeader",type:"boolean",description:"Density and emphasis options."},{name:"onRowClick",type:"(row: T) => void",description:"Makes the whole row clickable."},{name:"caption / footer",type:"string / ReactNode",description:"Table caption and a line under the table."}],accessibility:['Real table semantics: <th scope="col">, aria-sort on the sorted column, and a caption.',"Sorting is a real button inside the header cell, so it is keyboard operable.","Loading rows are skeletons marked aria-hidden, so a screen reader is not read a table of empty cells."],notes:["Paging and sorting are client-side \u2014 correct for a few thousand rows. For larger datasets, sort and page on the server and pass the page of rows in."]}];var jN={components:We.length,variants:We.length*3,frameworks:2,dependencies:0};var hr=C(Ne(),1);var Nb=C(Ne());var da=C(Ne()),jn=C(R()),Xv=da.createContext(null);function Kv({type:e="single",defaultValue:n,value:t,onValueChange:a,className:l="",children:r,...i}){let o=h=>h===void 0?[]:Array.isArray(h)?h:[h],[s,u]=da.useState(o(n)),d=t!==void 0,v=d?o(t):s;function p(h){let x=v.includes(h),w;x?w=v.filter(k=>k!==h):w=e==="single"?[h]:[...v,h],d||u(w),a?.(w)}return(0,jn.jsx)(Xv.Provider,{value:{openItems:v,toggle:p},children:(0,jn.jsx)("div",{className:["divide-y divide-[var(--border)] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]",l].filter(Boolean).join(" "),...i,children:r})})}function xi({value:e,title:n,subtitle:t,disabled:a=!1,className:l="",children:r,...i}){let o=da.useContext(Xv),s=da.useId(),u=e??s,d=o?.openItems.includes(u)??!1;return(0,jn.jsxs)("div",{className:l,...i,children:[(0,jn.jsxs)("button",{type:"button",disabled:a,"aria-expanded":d,"aria-controls":`panel-${s}`,onClick:()=>o?.toggle(u),className:"flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50 disabled:cursor-not-allowed disabled:opacity-50",children:[(0,jn.jsxs)("span",{className:"space-y-1",children:[(0,jn.jsx)("span",{className:"block font-semibold text-[var(--foreground)]",children:n}),t?(0,jn.jsx)("span",{className:"block text-sm text-[var(--muted)]",children:t}):null]}),(0,jn.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:["size-5 shrink-0 text-[var(--muted)] transition-transform duration-200",d?"rotate-180":""].join(" "),children:(0,jn.jsx)("path",{d:"m6 9 6 6 6-6"})})]}),(0,jn.jsx)("div",{id:`panel-${s}`,role:"region",hidden:!d,className:"border-t border-[var(--border)]/60 bg-[var(--surface-muted)]/30 px-6 py-5 text-sm leading-relaxed text-[var(--muted)]",children:r})]})}var Yn=C(R()),z1="relative flex gap-3 rounded-xl border p-4 text-sm leading-relaxed",M1={info:"border-[var(--primary)]/25 bg-[var(--primary)]/10 text-[var(--muted-foreground)]",success:"border-[var(--success)]/25 bg-[var(--success)]/10 text-[var(--muted-foreground)]",warning:"border-[var(--warning)]/25 bg-[var(--warning)]/10 text-[var(--muted-foreground)]",danger:"border-[var(--danger)]/25 bg-[var(--danger)]/10 text-[var(--muted-foreground)]"},B1={info:"text-[var(--primary)]",success:"text-[var(--success)]",warning:"text-[var(--warning)]",danger:"text-[var(--danger)]"},O1={info:(0,Yn.jsx)("path",{d:"M12 16v-4M12 8h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"}),success:(0,Yn.jsx)("path",{d:"M20 6 9 17l-5-5"}),warning:(0,Yn.jsx)("path",{d:"M12 9v4M12 17h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"}),danger:(0,Yn.jsx)("path",{d:"M12 9v4M12 17h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"})};function Qa({variant:e="info",icon:n=!0,className:t="",children:a,...l}){return(0,Yn.jsxs)("div",{role:e==="danger"?"alert":"status",className:[z1,M1[e],t].filter(Boolean).join(" "),...l,children:[n?(0,Yn.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:["mt-0.5 size-5 shrink-0",B1[e]].join(" "),children:O1[e]}):null,(0,Yn.jsx)("div",{className:"space-y-1",children:a})]})}function Xa({className:e="",...n}){return(0,Yn.jsx)("p",{className:["font-semibold text-[var(--foreground)]",e].filter(Boolean).join(" "),...n})}function Ka({className:e="",...n}){return(0,Yn.jsx)("p",{className:["text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}var Fv=C(Ne()),lr=C(R()),j1={sm:"size-8 text-xs",md:"size-10 text-sm",lg:"size-14 text-base"},H1={primary:"bg-[var(--primary)]/15 text-[var(--primary)]",accent:"bg-[var(--accent)]/15 text-[var(--accent)]",muted:"bg-[var(--surface-muted)] text-[var(--muted-foreground)]"};function _1(e=""){return e.trim().split(/\s+/).slice(0,2).map(n=>n[0]?.toUpperCase()??"").join("")}var L1={online:"bg-[var(--success)]",away:"bg-[var(--warning)]",offline:"bg-[var(--muted)]"};function rr({src:e,alt:n,name:t="",size:a="md",tone:l="primary",status:r,className:i="",...o}){let[s,u]=Fv.useState(!1),d=!!e&&!s;return(0,lr.jsxs)("span",{className:["relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border)] font-semibold",j1[a],d?"bg-[var(--surface-muted)]":H1[l],i].filter(Boolean).join(" "),...o,children:[d?(0,lr.jsx)("img",{src:e,alt:n??t,className:"size-full object-cover",onError:()=>u(!0)}):(0,lr.jsx)("span",{"aria-hidden":t?void 0:!0,children:_1(t)}),r?(0,lr.jsx)("span",{"aria-label":`Status: ${r}`,className:["absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-[var(--surface)]",L1[r]].join(" ")}):null]})}var Es=C(R()),V1="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5",U1={default:"border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]",primary:"border-[var(--primary)]/25 bg-[var(--primary)]/12 text-[var(--primary)]",accent:"border-[var(--accent)]/25 bg-[var(--accent)]/12 text-[var(--accent)]",success:"border-[var(--success)]/25 bg-[var(--success)]/12 text-[var(--success)]",warning:"border-[var(--warning)]/25 bg-[var(--warning)]/12 text-[var(--warning)]",danger:"border-[var(--danger)]/25 bg-[var(--danger)]/12 text-[var(--danger)]",outline:"border-[var(--border)] bg-transparent text-[var(--muted-foreground)]"};function me({variant:e="default",dot:n=!1,className:t="",children:a,...l}){return(0,Es.jsxs)("span",{className:[V1,U1[e],t].filter(Boolean).join(" "),...l,children:[n?(0,Es.jsx)("span",{"aria-hidden":"true",className:"size-1.5 rounded-full bg-current"}):null,a]})}var Ds=C(R()),I1="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50",q1={primary:"bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-blue-600 shadow-md shadow-[var(--primary)]/25",secondary:"bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-sky-600 shadow-md",outline:"border-2 border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--surface-muted)] hover:border-[var(--primary)]/40",ghost:"text-[var(--foreground)] hover:bg-[var(--surface-muted)]",accent:"bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-teal-600 shadow-md",danger:"bg-[var(--danger)] text-white hover:opacity-90 shadow-md"},G1={sm:"px-4 py-2 text-sm",md:"px-6 py-3 text-base",lg:"px-8 py-4 text-lg font-bold"};function At(e="primary",n="md",t=""){return[I1,q1[e],G1[n],t].filter(Boolean).join(" ")}function ke({variant:e="primary",size:n="md",loading:t=!1,className:a="",children:l,disabled:r,...i}){return(0,Ds.jsxs)("button",{className:At(e,n,a),disabled:r||t,"aria-busy":t||void 0,...i,children:[t?(0,Ds.jsx)("span",{"aria-hidden":"true",className:"size-4 animate-spin rounded-full border-2 border-current border-t-transparent"}):null,l]})}var Fa=C(R()),Y1="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm";function ir({interactive:e=!1,className:n="",...t}){return(0,Fa.jsx)("div",{className:[Y1,e?"transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md":"",n].filter(Boolean).join(" "),...t})}function wi({className:e="",...n}){return(0,Fa.jsx)("div",{className:["mb-4 space-y-1.5",e].join(" "),...n})}function Ni({className:e="",...n}){return(0,Fa.jsx)("h3",{className:["text-xl font-bold tracking-tight text-[var(--foreground)]",e].filter(Boolean).join(" "),...n})}function Ti({className:e="",...n}){return(0,Fa.jsx)("p",{className:["text-sm leading-relaxed text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function Pd({className:e="",...n}){return(0,Fa.jsx)("div",{className:e,...n})}function Jv({className:e="",...n}){return(0,Fa.jsx)("div",{className:["mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-4",e].filter(Boolean).join(" "),...n})}var or=C(Ne()),Zn=C(R());function Si({label:e,description:n,indeterminate:t=!1,className:a="",id:l,...r}){let i=or.useId(),o=l??i,s=or.useRef(null);return or.useEffect(()=>{s.current&&(s.current.indeterminate=t)},[t]),(0,Zn.jsxs)("div",{className:["flex items-start gap-3",a].filter(Boolean).join(" "),children:[(0,Zn.jsxs)("span",{className:"relative mt-0.5 inline-flex",children:[(0,Zn.jsx)("input",{ref:s,id:o,type:"checkbox",className:"peer size-4.5 cursor-pointer appearance-none rounded-md border border-[var(--border)] bg-[var(--surface)] transition-colors checked:border-[var(--primary)] checked:bg-[var(--primary)] indeterminate:border-[var(--primary)] indeterminate:bg-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50",...r}),(0,Zn.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"white",strokeWidth:3,strokeLinecap:"round",strokeLinejoin:"round",className:"pointer-events-none absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-0",children:(0,Zn.jsx)("path",{d:"M20 6 9 17l-5-5"})}),(0,Zn.jsx)("span",{"aria-hidden":"true",className:"pointer-events-none absolute left-1/2 top-1/2 h-0.5 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 peer-indeterminate:opacity-100"})]}),e||n?(0,Zn.jsxs)("label",{htmlFor:o,className:"cursor-pointer space-y-0.5",children:[e?(0,Zn.jsx)("span",{className:"block text-sm font-medium text-[var(--foreground)]",children:e}):null,n?(0,Zn.jsx)("span",{className:"block text-xs leading-relaxed text-[var(--muted)]",children:n}):null]}):null]})}var Ja=C(Ne());var sr=C(R());function pn({required:e=!1,hint:n,className:t="",children:a,...l}){return(0,sr.jsxs)("label",{className:["flex items-center justify-between gap-3 text-sm font-medium text-[var(--foreground)]",t].filter(Boolean).join(" "),...l,children:[(0,sr.jsxs)("span",{children:[a,e?(0,sr.jsx)("span",{"aria-hidden":"true",className:"ml-1 text-[var(--danger)]",children:"*"}):null]}),n?(0,sr.jsx)("span",{className:"text-xs font-normal text-[var(--muted)]",children:n}):null]})}var Ci=C(R()),Z1={sm:"px-3 py-1.5 text-[13px]",md:"px-4 py-2.5 text-sm",lg:"px-5 py-3 text-base"};function pa(e=!1,n="md",t=""){return["w-full rounded-xl border bg-[var(--surface)] text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",Z1[n],e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",t].filter(Boolean).join(" ")}function fa({label:e,hint:n,error:t,required:a=!1,htmlFor:l,messageId:r,className:i="",children:o}){let s=!!e,u=t??(s?void 0:n);return(0,Ci.jsxs)("div",{className:["space-y-2",i].filter(Boolean).join(" "),children:[e?(0,Ci.jsx)(pn,{htmlFor:l,required:a,hint:s?n:void 0,children:e}):null,o,u?(0,Ci.jsx)("p",{id:r,className:["text-xs leading-relaxed",t?"text-[var(--danger)]":"text-[var(--muted)]"].join(" "),role:t?"alert":void 0,children:u}):null]})}function ma(e){return e.replace(/\D+/g,"")}function $v(e,n=!0){let t=n?/[^\p{L}\s]+/gu:/[^\p{L}]+/gu,a=e.replace(t,"");return n?a.replace(/\s{2,}/g," "):a}function Pv(e){return e.replace(/[^\p{L}\p{N}\s]+/gu,"").replace(/\s{2,}/g," ")}function Q1(e){return e.toLowerCase().replace(/\s+/g," ").replace(/(^|\s)([a-z])/g,(n,t,a)=>t+a.toUpperCase())}function Wv(e,n="none"){switch(n){case"upper":return e.toUpperCase();case"lower":return e.toLowerCase();case"capitalize-words":return Q1(e);case"trim":return e.trimStart();default:return e}}function eb(e,n=0,t=!1){let a=e.replace(n>0?/[^\d.-]/g:/[^\d-]/g,"");if(t){let l=a.startsWith("-");a=a.replace(/-/g,""),a=l?`-${a}`:a}else a=a.replace(/-/g,"");if(n>0){let[l,...r]=a.split(".");return r.length===0?l:`${l}.${r.join("").slice(0,n)}`}return a}function ur(e,n=0){if(e===""||e==="-"||e===".")return null;let t=Number.parseFloat(e);if(Number.isNaN(t))return null;let a=10**n;return Math.round(t*a)/a}function Wd(e,n,t){let a=e;return typeof n=="number"&&(a=Math.max(n,a)),typeof t=="number"&&(a=Math.min(t,a)),a}function ki(e,n=0){let t=typeof e=="string"?Number.parseFloat(e):e;if(Number.isNaN(t))return"";let a=t<0,l=Math.abs(t).toFixed(n),[r,i]=l.split("."),o=r;if(r.length>3){let u=r.slice(-3);o=`${r.slice(0,-3).replace(/\B(?=(\d{2})+(?!\d))/g,",")},${u}`}let s=a?"-":"";return i?`${s}${o}.${i}`:`${s}${o}`}function ep(e,n=0){let t=typeof e=="string"?Number.parseFloat(e):e;return Number.isNaN(t)?"":t.toLocaleString("en-US",{minimumFractionDigits:n,maximumFractionDigits:n})}function nb(e,n={}){let{symbol:t="\u20B9",decimals:a=2,indian:l=!0,space:r=!1}=n,i=typeof e=="string"?Number.parseFloat(e):e;if(Number.isNaN(i))return"";let o=l?ki(i,a):ep(i,a);return`${t}${r?" ":""}${o}`}function tb(e){let n=ma(e).slice(0,10);return n.length<=5?n:`${n.slice(0,5)} ${n.slice(5)}`}var Ye=C(R());function ga({label:e,hint:n,error:t,invalid:a=!1,value:l,defaultValue:r=null,onValueChange:i,min:o,max:s,step:u=1,decimals:d=0,allowNegative:v=!1,thousandSeparator:p=!1,indianGrouping:h=!0,stepper:x=!1,prefix:w,suffix:k,placeholder:g,size:m="md",disabled:b=!1,id:y,className:T="",name:D,required:S,onBlur:A}){let H=Ja.useId(),z=y??H,[q,an]=Ja.useState(()=>r==null?"":String(r)),[oe,we]=Ja.useState(!1),ve=l!==void 0;Ja.useEffect(()=>{!ve||oe||an(l==null?"":String(l))},[l,ve,oe]);let X=ur(q,d),Be=!!t||a;function ya(fn){an(fn),i?.(ur(fn,d))}function O(fn){ya(eb(fn.target.value,d,v))}function Re(){if(we(!1),q===""||q==="-"){an(""),i?.(null),A?.();return}let fn=ur(q,d)??0,Ks=Wd(fn,o,s),vr=d>0?Ks.toFixed(d):String(Math.round(Ks));an(vr),i?.(ur(vr,d)),A?.()}function Xe(fn){if(b)return;let vr=Wd((X??o??0)+fn*u,o,s),xp=d>0?vr.toFixed(d):String(Math.round(vr));an(xp),i?.(ur(xp,d))}function _n(fn){fn.key==="ArrowUp"&&(fn.preventDefault(),Xe(1)),fn.key==="ArrowDown"&&(fn.preventDefault(),Xe(-1))}let M=q===""?"":oe||!p?q:h?ki(q,d):ep(q,d),xa="flex size-7 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] disabled:pointer-events-none disabled:opacity-40";return(0,Ye.jsxs)(fa,{label:e,hint:n,error:t,htmlFor:z,required:S,messageId:`${z}-message`,children:[D?(0,Ye.jsx)("input",{type:"hidden",name:D,value:X===null?"":String(X)}):null,(0,Ye.jsxs)("div",{className:"relative flex items-center",children:[w?(0,Ye.jsx)("span",{className:"pointer-events-none absolute left-3 text-sm text-[var(--muted)]",children:w}):null,(0,Ye.jsx)("input",{id:z,required:S,inputMode:d>0?"decimal":"numeric",autoComplete:"off",value:M,onChange:O,onFocus:()=>we(!0),onBlur:Re,onKeyDown:_n,disabled:b,placeholder:g,"aria-invalid":Be||void 0,"aria-describedby":t||!e&&n?`${z}-message`:void 0,className:pa(Be,m,[w?"pl-8":"",k||x?"pr-20":"","tabular-nums",T].join(" "))}),(0,Ye.jsxs)("div",{className:"absolute right-2 flex items-center gap-1",children:[k?(0,Ye.jsx)("span",{className:"text-sm text-[var(--muted)]",children:k}):null,x?(0,Ye.jsxs)("span",{className:"flex flex-col gap-0.5",children:[(0,Ye.jsx)("button",{type:"button",tabIndex:-1,"aria-label":"Increase",className:xa,disabled:b||typeof s=="number"&&(X??0)>=s,onClick:()=>Xe(1),children:(0,Ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,Ye.jsx)("path",{d:"m6 15 6-6 6 6"})})}),(0,Ye.jsx)("button",{type:"button",tabIndex:-1,"aria-label":"Decrease",className:xa,disabled:b||typeof o=="number"&&(X??0)<=o,onClick:()=>Xe(-1),children:(0,Ye.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,Ye.jsx)("path",{d:"m6 9 6 6 6-6"})})})]}):null]})]})]})}var ab=C(R());function Ai({symbol:e="\u20B9",decimals:n=2,allowNegative:t=!1,...a}){return(0,ab.jsx)(ga,{...a,decimals:n,allowNegative:t,thousandSeparator:!0,indianGrouping:!0,prefix:e,step:1})}var Ei=C(Ne());var Hn=C(Ne()),Ze=C(R());function Ri({trigger:e,items:n=[],sections:t,align:a="end",width:l="w-52",className:r=""}){let[i,o]=Hn.useState(!1),s=Hn.useRef(null),u=Hn.useRef(null),d=t??[{items:n}];Hn.useEffect(()=>{if(!i)return;function h(w){s.current?.contains(w.target)||o(!1)}function x(w){if(w.key==="Escape"){o(!1),s.current?.querySelector('[aria-haspopup="menu"]')?.focus();return}if(w.key!=="ArrowDown"&&w.key!=="ArrowUp")return;w.preventDefault();let k=Array.from(u.current?.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])')??[]);if(k.length===0)return;let g=k.indexOf(document.activeElement);(w.key==="ArrowDown"?k[g<0?0:(g+1)%k.length]:k[g<0?k.length-1:(g-1+k.length)%k.length]).focus()}return document.addEventListener("mousedown",h),document.addEventListener("keydown",x),()=>{document.removeEventListener("mousedown",h),document.removeEventListener("keydown",x)}},[i]),Hn.useEffect(()=>{if(!i)return;u.current?.querySelector('[role="menuitem"]')?.focus()},[i]);let v=Hn.cloneElement(e,{onClick:h=>{e.props.onClick?.(h),o(x=>!x)},"aria-haspopup":"menu","aria-expanded":i}),p=h=>["flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors",h.disabled?"cursor-not-allowed text-[var(--muted)]/50":h.danger?"text-[var(--danger)] hover:bg-[var(--danger)]/10":"text-[var(--foreground)] hover:bg-[var(--surface-muted)]"].join(" ");return(0,Ze.jsxs)("div",{ref:s,className:["relative inline-flex",r].filter(Boolean).join(" "),children:[v,i?(0,Ze.jsx)("div",{ref:u,role:"menu",className:["absolute top-full z-40 mt-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-lg",l,a==="end"?"right-0":"left-0"].join(" "),children:d.map((h,x)=>(0,Ze.jsxs)("div",{children:[h.heading?(0,Ze.jsx)("p",{className:"px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]",children:h.heading}):null,h.items.map((w,k)=>{let g=(0,Ze.jsxs)(Ze.Fragment,{children:[w.icon?(0,Ze.jsx)("span",{className:"flex shrink-0",children:w.icon}):null,(0,Ze.jsx)("span",{className:"flex-1 truncate",children:w.label}),w.shortcut?(0,Ze.jsx)("span",{className:"font-mono text-[11px] text-[var(--muted)]",children:w.shortcut}):null]}),m=`${h.heading??x}-${w.label}-${k}`;return(0,Ze.jsxs)(Hn.Fragment,{children:[w.separatorBefore?(0,Ze.jsx)("div",{className:"my-1 h-px bg-[var(--border)]",role:"separator"}):null,w.href&&!w.disabled?(0,Ze.jsx)("a",{role:"menuitem",href:w.href,className:p(w),onClick:()=>o(!1),children:g}):(0,Ze.jsx)("button",{type:"button",role:"menuitem",disabled:w.disabled,"aria-disabled":w.disabled||void 0,className:p(w),onClick:()=>{w.disabled||(w.onClick?.(),o(!1))},children:g})]},m)})]},h.heading??x))}):null]})}var zs=C(R()),X1={block:"h-4 w-full rounded-md",text:"h-3.5 w-3/4 rounded-md",circle:"size-10 rounded-full",card:"h-40 w-full rounded-2xl"};function Rt({variant:e="block",className:n="",...t}){return(0,zs.jsx)("div",{"aria-hidden":"true",className:["animate-pulse bg-[var(--surface-muted)]",X1[e],n].filter(Boolean).join(" "),...t})}function lb({lines:e=3}){return(0,zs.jsx)("div",{className:"space-y-2.5","aria-hidden":"true",children:Array.from({length:e}).map((n,t)=>(0,zs.jsx)(Rt,{variant:"text",className:t===e-1?"w-1/2":void 0},t))})}var L=C(R()),rb={left:"text-left",center:"text-center",right:"text-right"},np={sm:"hidden sm:table-cell",md:"hidden md:table-cell",lg:"hidden lg:table-cell"};function Ms(e,n){return e[n]}function K1(e,n){let t=Ms(e,n.key);if(t==null||t==="")return"\u2014";switch(n.type){case"number":return ki(t);case"currency":return nb(t);case"date":return new Date(t).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});case"badge":{let a=String(t),l=n.badgeTones?.[a]??"default";return(0,L.jsx)(me,{variant:l,dot:!0,children:a})}default:return String(t)}}function ib({columns:e,data:n,rowKey:t,actions:a=[],actionsHeader:l="Actions",actionsVariant:r="auto",renderActions:i,caption:o,loading:s=!1,loadingRows:u=5,empty:d="No records yet.",striped:v=!1,dense:p=!1,hoverable:h=!0,stickyHeader:x=!1,sortable:w=!1,defaultSort:k,pageSize:g,onRowClick:m,footer:b,className:y=""}){let[T,D]=Ei.useState(k??null),[S,A]=Ei.useState(0),H=Ei.useMemo(()=>{if(!T)return n;let O=[...n];return O.sort((Re,Xe)=>{let _n=Ms(Re,T.key),M=Ms(Xe,T.key);if(_n===M)return 0;if(_n==null||_n==="")return 1;if(M==null||M==="")return-1;let xa=typeof _n=="number"&&typeof M=="number"?_n-M:String(_n).localeCompare(String(M),"en-IN",{numeric:!0,sensitivity:"base"});return T.direction==="asc"?xa:-xa}),O},[n,T]),z=g?Math.max(1,Math.ceil(H.length/g)):1,q=Math.min(S,z-1),an=g?H.slice(q*g,q*g+g):H;function oe(O){!w||!O.sortable||(A(0),D(Re=>Re?.key!==O.key?{key:O.key,direction:"asc"}:{key:O.key,direction:Re.direction==="asc"?"desc":"asc"}))}function we(O,Re){return typeof t=="function"?t(O):typeof t=="string"?String(Ms(O,t)):Re}let ve=!!i||a.length>0,X=r==="menu"||r==="auto"&&a.length>2,Be=p?"px-4 py-2":"px-4 py-3.5",ya=p?"px-4 py-2":"px-4 py-3";return(0,L.jsxs)("div",{className:["w-full",y].filter(Boolean).join(" "),children:[(0,L.jsx)("div",{className:"w-full overflow-x-auto rounded-2xl border border-[var(--border)]",children:(0,L.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[o?(0,L.jsx)("caption",{className:"border-b border-[var(--border)] px-4 py-2.5 text-left text-xs text-[var(--muted)]",children:o}):null,(0,L.jsx)("thead",{className:x?"sticky top-0 z-10":void 0,children:(0,L.jsxs)("tr",{className:"bg-[var(--surface-muted)]/60",children:[e.map(O=>{let Re=T?.key===O.key,Xe=w&&O.sortable;return(0,L.jsx)("th",{scope:"col",style:O.width?{width:O.width}:void 0,"aria-sort":Re?T?.direction==="asc"?"ascending":"descending":void 0,className:[ya,"whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",rb[O.align??"left"],O.hideBelow?np[O.hideBelow]:""].filter(Boolean).join(" "),children:Xe?(0,L.jsxs)("button",{type:"button",onClick:()=>oe(O),className:"inline-flex items-center gap-1.5 transition-colors hover:text-[var(--foreground)]",children:[O.header,(0,L.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.4,strokeLinecap:"round",className:["size-3 transition-transform",Re?"text-[var(--primary)]":"opacity-40",Re&&T?.direction==="desc"?"rotate-180":""].join(" "),"aria-hidden":"true",children:(0,L.jsx)("path",{d:"m6 15 6-6 6 6"})})]}):O.header},O.key)}),ve?(0,L.jsx)("th",{scope:"col",className:[ya,"whitespace-nowrap text-right text-xs font-semibold uppercase tracking-wider text-[var(--muted)]"].join(" "),children:l}):null]})}),(0,L.jsxs)("tbody",{className:"divide-y divide-[var(--border)]",children:[s?Array.from({length:u}).map((O,Re)=>(0,L.jsxs)("tr",{children:[e.map(Xe=>(0,L.jsx)("td",{className:[Be,Xe.hideBelow?np[Xe.hideBelow]:""].filter(Boolean).join(" "),children:(0,L.jsx)(Rt,{className:"h-3.5 w-3/4"})},Xe.key)),ve?(0,L.jsx)("td",{className:Be,children:(0,L.jsx)(Rt,{className:"ml-auto h-3.5 w-10"})}):null]},`skeleton-${Re}`)):null,!s&&an.length===0?(0,L.jsx)("tr",{children:(0,L.jsx)("td",{colSpan:e.length+(ve?1:0),className:"px-4 py-12 text-center text-sm text-[var(--muted)]",children:d})}):null,s?null:an.map((O,Re)=>{let Xe=a.filter(M=>!M.hidden?.(O)),_n=Xe.map((M,xa)=>({label:M.label,icon:M.icon,danger:M.danger,disabled:M.disabled?.(O),separatorBefore:M.danger&&xa>0,onClick:()=>M.onClick(O)}));return(0,L.jsxs)("tr",{onClick:m?()=>m(O):void 0,onKeyDown:m?M=>{M.target===M.currentTarget&&(M.key!=="Enter"&&M.key!==" "||(M.preventDefault(),m(O)))}:void 0,tabIndex:m?0:void 0,className:[h?"transition-colors hover:bg-[var(--surface-muted)]/50":"",v&&Re%2===1?"bg-[var(--surface-muted)]/25":"",m?"cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--primary)]/50":""].filter(Boolean).join(" "),children:[e.map(M=>(0,L.jsx)("td",{className:[Be,"text-[var(--muted-foreground)]",rb[M.align??"left"],M.type==="number"||M.type==="currency"?"tabular-nums":"",M.type==="text"&&M.align!=="right"?"text-[var(--foreground)]":"",M.hideBelow?np[M.hideBelow]:"",M.className??""].filter(Boolean).join(" "),children:M.render?M.render(O,Re):K1(O,M)},M.key)),ve?(0,L.jsx)("td",{className:[Be,"text-right"].join(" "),onClick:M=>M.stopPropagation(),onKeyDown:M=>M.stopPropagation(),children:i?i(O):X?(0,L.jsx)(Ri,{align:"end",width:"w-44",items:_n,trigger:(0,L.jsx)("button",{type:"button","aria-label":"Row actions",className:"inline-flex size-8 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:(0,L.jsxs)("svg",{viewBox:"0 0 24 24",fill:"currentColor",className:"size-4","aria-hidden":"true",children:[(0,L.jsx)("circle",{cx:"12",cy:"5",r:"1.7"}),(0,L.jsx)("circle",{cx:"12",cy:"12",r:"1.7"}),(0,L.jsx)("circle",{cx:"12",cy:"19",r:"1.7"})]})})}):(0,L.jsx)("span",{className:"inline-flex items-center gap-1",children:Xe.map(M=>(0,L.jsxs)("button",{type:"button",disabled:M.disabled?.(O),onClick:()=>M.onClick(O),className:["inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-40",M.danger?"text-[var(--danger)] hover:bg-[var(--danger)]/10":"text-[var(--primary)] hover:bg-[var(--primary)]/10"].join(" "),children:[M.icon,M.label]},M.label))})}):null]},we(O,Re))})]})]})}),g&&!s&&H.length>g?(0,L.jsxs)("div",{className:"mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]",children:[(0,L.jsxs)("span",{children:["Showing ",q*g+1,"\u2013",Math.min((q+1)*g,H.length)," of ",H.length]}),(0,L.jsxs)("span",{className:"flex items-center gap-2",children:[(0,L.jsx)("button",{type:"button",onClick:()=>A(O=>Math.max(0,O-1)),disabled:q===0,className:"rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40",children:"Previous"}),(0,L.jsxs)("span",{className:"tabular-nums",children:[q+1," / ",z]}),(0,L.jsx)("button",{type:"button",onClick:()=>A(O=>Math.min(z-1,O+1)),disabled:q>=z-1,className:"rounded-lg border border-[var(--border)] px-3 py-1.5 font-medium transition-colors hover:border-[var(--primary)]/40 disabled:opacity-40",children:"Next"})]})]}):null,b?(0,L.jsx)("div",{className:"mt-3 text-xs text-[var(--muted)]",children:b}):null]})}var Di=C(Ne());var en=C(R()),F1=[{label:"Too short",tone:"bg-[var(--danger)]",width:"w-1/4"},{label:"Weak",tone:"bg-[var(--danger)]",width:"w-1/3"},{label:"Fair",tone:"bg-[var(--warning)]",width:"w-2/4"},{label:"Good",tone:"bg-[var(--primary)]",width:"w-3/4"},{label:"Strong",tone:"bg-[var(--success)]",width:"w-full"}];function J1(e){if(!e)return 0;let n=0;return e.length>=8&&(n+=1),e.length>=12&&(n+=1),/[a-z]/.test(e)&&/[A-Z]/.test(e)&&(n+=1),/\d/.test(e)&&(n+=1),/[^A-Za-z0-9]/.test(e)&&(n+=1),Math.min(n,4)}function tp({label:e,hint:n,error:t,invalid:a=!1,value:l,defaultValue:r="",onValueChange:i,showStrength:o=!1,placeholder:s="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",size:u="md",disabled:d=!1,id:v,className:p="",name:h,required:x,autoComplete:w="current-password"}){let k=Di.useId(),g=v??k,[m,b]=Di.useState(!1),[y,T]=Di.useState(r),D=l!==void 0,S=D?l:y,A=!!t||a,H=F1[J1(S)];function z(q){D||T(q.target.value),i?.(q.target.value)}return(0,en.jsxs)(fa,{label:e,hint:n,error:t,htmlFor:g,required:x,messageId:`${g}-message`,children:[(0,en.jsxs)("div",{className:"relative flex items-center",children:[(0,en.jsx)("input",{id:g,name:h,required:x,type:m?"text":"password",autoComplete:w,value:S,onChange:z,disabled:d,placeholder:s,"aria-invalid":A||void 0,"aria-describedby":t||!e&&n?`${g}-message`:void 0,className:pa(A,u,["pr-11",p].join(" "))}),(0,en.jsx)("button",{type:"button",onClick:()=>b(q=>!q),"aria-label":m?"Hide password":"Show password","aria-pressed":m,disabled:d,className:"absolute right-3 flex size-6 items-center justify-center rounded-md text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:m?(0,en.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"size-4","aria-hidden":"true",children:[(0,en.jsx)("path",{d:"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"}),(0,en.jsx)("circle",{cx:"12",cy:"12",r:"3"})]}):(0,en.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"size-4","aria-hidden":"true",children:(0,en.jsx)("path",{d:"M3 3l18 18M10.6 10.6a3 3 0 0 0 4.2 4.2M9.4 5.3A9.9 9.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-2.4 3.4M6.3 6.9A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 3.7-.7"})})})]}),o&&S?(0,en.jsxs)("div",{className:"space-y-1.5",children:[(0,en.jsx)("div",{className:"h-1 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]",children:(0,en.jsx)("div",{className:`h-full rounded-full transition-all ${H.tone} ${H.width}`})}),(0,en.jsx)("p",{className:"text-[11px] text-[var(--muted)]",children:H.label})]}):null]})}var Et=C(Ne());var $a=C(R());function Bs({label:e,hint:n,error:t,invalid:a=!1,value:l,defaultValue:r="",onValueChange:i,countryCode:o="+91",length:s=10,placeholder:u="98765 43210",size:d="md",disabled:v=!1,id:p,className:h="",name:x,required:w}){let k=Et.useId(),g=p??k,m=Et.useRef(null),b=Et.useRef(null),[y,T]=Et.useState(r),D=l!==void 0,S=ma(D?l:y).slice(0,s),A=!!t||a,H=tb(S);function z(oe,we){b.current=Math.min(we,oe.length),D||T(oe),i?.(oe)}function q(oe){let{value:we,selectionStart:ve}=oe.target,X=ve??we.length,Be=ma(we).slice(0,s);z(Be,ma(we.slice(0,X)).length)}function an(oe){if(oe.key!=="Backspace"&&oe.key!=="Delete")return;let we=oe.currentTarget,ve=we.selectionStart??0,X=we.selectionEnd??0;if(ve!==X)return;let Be=oe.key==="Backspace"?ve-1:ve;if(H[Be]!==" ")return;let ya=ma(H.slice(0,Be)).length,O=oe.key==="Backspace"?ya-1:ya;O<0||O>=S.length||(oe.preventDefault(),z(S.slice(0,O)+S.slice(O+1),O))}return Et.useLayoutEffect(()=>{let oe=m.current,we=b.current;if(!oe||we===null||(b.current=null,document.activeElement!==oe))return;let ve=0,X=H.length;for(let Be=0;Be<H.length;Be+=1)if(/\d/.test(H[Be])&&(ve+=1),ve===we){X=Be+1;break}oe.setSelectionRange(X,X)},[H,S]),(0,$a.jsxs)(fa,{label:e,hint:n,error:t,htmlFor:g,required:w,messageId:`${g}-message`,children:[x?(0,$a.jsx)("input",{type:"hidden",name:x,value:S}):null,(0,$a.jsxs)("div",{className:"flex items-stretch",children:[(0,$a.jsx)("span",{className:"flex select-none items-center rounded-l-xl border border-r-0 border-[var(--border)] bg-[var(--surface-muted)] px-3 text-sm text-[var(--muted)]",children:o}),(0,$a.jsx)("input",{ref:m,id:g,required:w,type:"tel",inputMode:"numeric",autoComplete:"tel-national",value:H,onChange:q,onKeyDown:an,disabled:v,placeholder:u,"aria-invalid":A||void 0,"aria-describedby":t||!e&&n?`${g}-message`:void 0,className:pa(A,d,["rounded-l-none tabular-nums",h].join(" "))})]})]})}var Os=C(Ne());var Qn=C(R());function cr({label:e,hint:n,error:t,invalid:a=!1,value:l,defaultValue:r="",onValueChange:i,allowed:o="any",allowSpaces:s=!0,transform:u="none",maxLength:d,showCount:v=!1,clearable:p=!1,startIcon:h,endIcon:x,size:w="md",className:k="",id:g,disabled:m,required:b,...y}){let T=Os.useId(),D=g??T;function S(ve){let X=ve;switch(o){case"alpha":X=$v(X,s);break;case"alphanumeric":X=Pv(X);break;case"digits":X=ma(X);break;default:break}return X=Wv(X,u),typeof d=="number"&&(X=X.slice(0,d)),X}let[A,H]=Os.useState(()=>S(r)),z=l!==void 0,q=z?l:A;function an(ve){let X=S(ve.target.value);z||H(X),i?.(X)}let oe=!!t||a,we=!!m;return(0,Qn.jsxs)(fa,{label:e,hint:n,error:t,htmlFor:D,required:b,messageId:`${D}-message`,children:[(0,Qn.jsxs)("div",{className:"relative flex items-center",children:[h?(0,Qn.jsx)("span",{className:"pointer-events-none absolute left-3 flex text-[var(--muted)]",children:h}):null,(0,Qn.jsx)("input",{id:D,value:q,onChange:an,disabled:we,"aria-invalid":oe||void 0,"aria-describedby":t||!e&&n?`${D}-message`:void 0,required:b,maxLength:d,className:pa(oe,w,[h?"pl-10":"",x||p?"pr-10":"",k].join(" ")),...y}),p&&q&&!we?(0,Qn.jsx)("button",{type:"button","aria-label":"Clear",onClick:()=>{z||H(""),i?.("")},className:"absolute right-3 flex size-5 items-center justify-center rounded-full text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",children:(0,Qn.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,Qn.jsx)("path",{d:"M18 6 6 18M6 6l12 12"})})}):x?(0,Qn.jsx)("span",{className:"absolute right-3 flex text-[var(--muted)]",children:x}):null]}),v&&typeof d=="number"?(0,Qn.jsxs)("p",{className:"text-right text-[11px] tabular-nums text-[var(--muted)]",children:[q.length," / ",d]}):null]})}var he=C(Ne()),nn=C(R()),zi=he.createContext(null);function ob({open:e,defaultOpen:n=!1,onOpenChange:t,children:a}){let[l,r]=he.useState(n),i=he.useId(),o=e!==void 0,s=o?e:l,u=he.useCallback(v=>{o||r(v),t?.(v)},[o,t]),d=he.useMemo(()=>({open:s,setOpen:u,titleId:i}),[s,u,i]);return he.useEffect(()=>{if(!s)return;let v=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=v}},[s]),(0,nn.jsx)(zi.Provider,{value:d,children:a})}function sb({className:e="",children:n,...t}){let a=he.useContext(zi);return(0,nn.jsx)("button",{type:"button",onClick:()=>a?.setOpen(!0),className:e,...t,children:n})}function ub({dismissOnBackdrop:e=!0,className:n="",children:t,...a}){let l=he.useContext(zi),r=he.useRef(null),i=l?.open??!1,o=l?.setOpen;return he.useEffect(()=>{if(!i)return;function s(u){if(u.key==="Escape"){o?.(!1);return}if(u.key!=="Tab")return;let d=r.current;if(!d)return;let v=Array.from(d.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(w=>w.offsetParent!==null||w===d);if(v.length===0){u.preventDefault(),d.focus();return}let p=v[0],h=v[v.length-1],x=document.activeElement;u.shiftKey&&(x===p||x===d)?(u.preventDefault(),h.focus()):!u.shiftKey&&x===h&&(u.preventDefault(),p.focus())}return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[i,o]),he.useEffect(()=>{if(!i)return;let s=document.activeElement;return r.current?.focus(),()=>{s&&typeof s.focus=="function"&&s.focus()}},[i]),i?(0,nn.jsxs)("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4",children:[(0,nn.jsx)("div",{"aria-hidden":"true",onClick:()=>e&&l?.setOpen(!1),className:"absolute inset-0 bg-black/60 backdrop-blur-sm"}),(0,nn.jsxs)("div",{ref:r,role:"dialog","aria-modal":"true","aria-labelledby":l?.titleId,tabIndex:-1,className:["relative z-10 w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-lg focus:outline-none",n].filter(Boolean).join(" "),...a,children:[(0,nn.jsx)("button",{type:"button",onClick:()=>l?.setOpen(!1),"aria-label":"Close dialog",className:"absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50",children:(0,nn.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4",children:(0,nn.jsx)("path",{d:"M18 6 6 18M6 6l12 12"})})}),t]})]}):null}function cb({className:e="",...n}){return(0,nn.jsx)("div",{className:["mb-4 space-y-1.5 pr-8",e].join(" "),...n})}function db({className:e="",...n}){let t=he.useContext(zi);return(0,nn.jsx)("h2",{id:t?.titleId,className:["text-xl font-bold tracking-tight",e].filter(Boolean).join(" "),...n})}function pb({className:e="",...n}){return(0,nn.jsx)("p",{className:["text-sm leading-relaxed text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function fb({className:e="",...n}){return(0,nn.jsx)("div",{className:["mt-6 flex flex-wrap justify-end gap-3",e].filter(Boolean).join(" "),...n})}function ap({className:e="",children:n,...t}){let a=he.useContext(zi);return(0,nn.jsx)("button",{type:"button",onClick:()=>a?.setOpen(!1),className:e,...t,children:n})}var dr=C(R()),$1="w-full rounded-xl border bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60";function Dt({invalid:e=!1,startIcon:n,endIcon:t,className:a="",...l}){let i=(0,dr.jsx)("input",{"aria-invalid":e||void 0,className:[$1,e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",n?"pl-10":"",t?"pr-10":"",a].filter(Boolean).join(" "),...l});return!n&&!t?i:(0,dr.jsxs)("div",{className:"relative flex items-center",children:[n?(0,dr.jsx)("span",{className:"pointer-events-none absolute left-3 flex text-[var(--muted)]",children:n}):null,i,t?(0,dr.jsx)("span",{className:"absolute right-3 flex text-[var(--muted)]",children:t}):null]})}var ha=C(R()),P1={primary:"bg-[var(--primary)]",accent:"bg-[var(--accent)]",success:"bg-[var(--success)]",warning:"bg-[var(--warning)]",danger:"bg-[var(--danger)]"};function Pa({value:e,max:n=100,tone:t="primary",showValue:a=!1,label:l,size:r="md",className:i="",...o}){let s=Math.min(100,Math.max(0,e/n*100));return(0,ha.jsxs)("div",{className:i,...o,children:[a||l?(0,ha.jsxs)("div",{className:"mb-1.5 flex items-center justify-between text-xs font-medium text-[var(--muted)]",children:[(0,ha.jsx)("span",{children:l}),a?(0,ha.jsxs)("span",{children:[Math.round(s),"%"]}):null]}):null,(0,ha.jsx)("div",{role:"progressbar","aria-valuenow":e,"aria-valuemin":0,"aria-valuemax":n,"aria-label":l??"Progress",className:["w-full overflow-hidden rounded-full bg-[var(--surface-muted)]",r==="sm"?"h-1.5":"h-2.5"].join(" "),children:(0,ha.jsx)("div",{className:["h-full rounded-full transition-[width] duration-500 ease-out",P1[t]].join(" "),style:{width:`${s}%`}})})]})}var va=C(R());function lp({options:e=[],invalid:n=!1,placeholder:t,className:a="",children:l,...r}){return(0,va.jsxs)("div",{className:"relative",children:[(0,va.jsxs)("select",{"aria-invalid":n||void 0,className:["w-full appearance-none rounded-xl border bg-[var(--surface)] px-4 py-2.5 pr-10 text-sm text-[var(--foreground)] transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",n?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",a].filter(Boolean).join(" "),...r,children:[t?(0,va.jsx)("option",{value:"",children:t}):null,e.map(o=>(0,va.jsx)("option",{value:o.value,disabled:o.disabled,children:o.label},o.value)),l]}),(0,va.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",className:"pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[var(--muted)]",children:(0,va.jsx)("path",{d:"m6 9 6 6 6-6"})})]})}var Wa=C(R());function Mi({orientation:e="horizontal",label:n,className:t="",...a}){return e==="vertical"?(0,Wa.jsx)("div",{role:"separator","aria-orientation":"vertical",className:["h-full w-px shrink-0 bg-[var(--border)]",t].filter(Boolean).join(" "),...a}):n?(0,Wa.jsxs)("div",{role:"separator",className:["flex items-center gap-3 text-xs uppercase tracking-wider text-[var(--muted)]",t].filter(Boolean).join(" "),...a,children:[(0,Wa.jsx)("span",{className:"h-px flex-1 bg-[var(--border)]"}),n,(0,Wa.jsx)("span",{className:"h-px flex-1 bg-[var(--border)]"})]}):(0,Wa.jsx)("div",{role:"separator","aria-orientation":"horizontal",className:["h-px w-full bg-[var(--border)]",t].filter(Boolean).join(" "),...a})}var js=C(Ne()),ba=C(R());function Bi({checked:e,defaultChecked:n=!1,onCheckedChange:t,label:a,description:l,size:r="md",disabled:i=!1,className:o="",...s}){let[u,d]=js.useState(n),v=e!==void 0,p=v?e:u,h=`${js.useId()}-label`;function x(){let m=!p;v||d(m),t?.(m)}let w=r==="sm"?"h-5 w-9":"h-6 w-11",k=r==="sm"?"size-3.5":"size-4.5",g=r==="sm"?"translate-x-4":"translate-x-5";return(0,ba.jsxs)("div",{className:["flex items-start gap-3",o].filter(Boolean).join(" "),children:[(0,ba.jsx)("button",{type:"button",role:"switch","aria-checked":p,"aria-labelledby":a?h:void 0,"aria-label":a?void 0:s["aria-label"],disabled:i,onClick:x,className:["relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:cursor-not-allowed disabled:opacity-50",w,p?"border-[var(--primary)] bg-[var(--primary)]":"border-[var(--border)] bg-[var(--surface-muted)]"].join(" "),...s,children:(0,ba.jsx)("span",{"aria-hidden":"true",className:["pointer-events-none ml-0.5 block rounded-full bg-white shadow-sm transition-transform duration-200",k,p?g:"translate-x-0"].join(" ")})}),a||l?(0,ba.jsxs)("div",{className:"space-y-0.5",children:[a?(0,ba.jsx)("p",{id:h,className:"text-sm font-medium text-[var(--foreground)]",children:a}):null,l?(0,ba.jsx)("p",{className:"text-xs leading-relaxed text-[var(--muted)]",children:l}):null]}):null]})}var zt=C(R());function mb({className:e="",...n}){return(0,zt.jsx)("div",{className:"w-full overflow-x-auto rounded-2xl border border-[var(--border)]",children:(0,zt.jsx)("table",{className:["w-full border-collapse text-left text-sm",e].filter(Boolean).join(" "),...n})})}function gb({className:e="",...n}){return(0,zt.jsx)("thead",{className:["bg-[var(--surface-muted)]/60",e].filter(Boolean).join(" "),...n})}function hb({className:e="",...n}){return(0,zt.jsx)("tbody",{className:["divide-y divide-[var(--border)]",e].filter(Boolean).join(" "),...n})}function rp({className:e="",...n}){return(0,zt.jsx)("tr",{className:["transition-colors hover:bg-[var(--surface-muted)]/50",e].filter(Boolean).join(" "),...n})}function Oi({className:e="",...n}){return(0,zt.jsx)("th",{className:["whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}function ji({className:e="",...n}){return(0,zt.jsx)("td",{className:["px-4 py-3.5 text-[var(--muted-foreground)]",e].filter(Boolean).join(" "),...n})}function vb({className:e="",...n}){return(0,zt.jsx)("caption",{className:["px-4 py-3 text-left text-xs text-[var(--muted)]",e].filter(Boolean).join(" "),...n})}var Xn=C(Ne()),pr=C(R()),ip=Xn.createContext(null);function bb({defaultValue:e,value:n,onValueChange:t,className:a="",children:l,...r}){let[i,o]=Xn.useState(e),s=Xn.useId(),u=n!==void 0,d=u?n:i;function v(p){u||o(p),t?.(p)}return(0,pr.jsx)(ip.Provider,{value:{value:d,setValue:v,baseId:s},children:(0,pr.jsx)("div",{className:a,...r,children:l})})}function yb({className:e="",onKeyDown:n,...t}){let a=Xn.useRef(null);function l(r){if(n?.(r),r.defaultPrevented||!["ArrowRight","ArrowLeft","Home","End"].includes(r.key))return;let o=Array.from(a.current?.querySelectorAll('[role="tab"]:not([disabled])')??[]);if(o.length===0)return;let s=o.indexOf(document.activeElement),u=s<0?0:s,d=u;r.key==="ArrowRight"&&(d=(u+1)%o.length),r.key==="ArrowLeft"&&(d=(u-1+o.length)%o.length),r.key==="Home"&&(d=0),r.key==="End"&&(d=o.length-1),r.preventDefault(),o[d].focus(),o[d].click()}return(0,pr.jsx)("div",{ref:a,role:"tablist","aria-orientation":"horizontal",onKeyDown:l,className:["inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface)] p-1",e].filter(Boolean).join(" "),...t})}function Hs({value:e,className:n="",children:t,...a}){let l=Xn.useContext(ip),r=l?.value===e;return(0,pr.jsx)("button",{type:"button",role:"tab",id:`tab-${l?.baseId}-${e}`,"aria-selected":r,"aria-controls":`panel-${l?.baseId}-${e}`,tabIndex:r?0:-1,onClick:()=>l?.setValue(e),className:["rounded-full px-4 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/50",r?"bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm":"text-[var(--muted)] hover:text-[var(--foreground)]",n].filter(Boolean).join(" "),...a,children:t})}function _s({value:e,className:n="",children:t,...a}){let l=Xn.useContext(ip);return l?.value!==e?null:(0,pr.jsx)("div",{role:"tabpanel",id:`panel-${l?.baseId}-${e}`,"aria-labelledby":`tab-${l?.baseId}-${e}`,tabIndex:0,className:["focus-visible:outline-none",n].filter(Boolean).join(" "),...a,children:t})}var wb=C(R());function xb({invalid:e=!1,className:n="",rows:t=4,...a}){return(0,wb.jsx)("textarea",{rows:t,"aria-invalid":e||void 0,className:["w-full resize-y rounded-xl border bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60",e?"border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30":"border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30",n].filter(Boolean).join(" "),...a})}var Vs=C(R()),W1={top:"bottom-full left-1/2 mb-2 -translate-x-1/2",bottom:"top-full left-1/2 mt-2 -translate-x-1/2",left:"right-full top-1/2 mr-2 -translate-y-1/2",right:"left-full top-1/2 ml-2 -translate-y-1/2"};function Ls({label:e,side:n="top",children:t,className:a=""}){return(0,Vs.jsxs)("span",{className:["group relative inline-flex",a].filter(Boolean).join(" "),children:[t,(0,Vs.jsx)("span",{role:"tooltip",className:["pointer-events-none absolute z-40 w-max max-w-64 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1.5 text-xs font-medium text-[var(--foreground)] opacity-0 shadow-md transition-opacity duration-150","group-hover:opacity-100 group-focus-within:opacity-100",W1[n]].join(" "),children:e})]})}var f=C(R()),ew=[{label:"Starter",value:"starter"},{label:"Growth",value:"growth"},{label:"Enterprise",value:"enterprise"}];function nw(){return(0,f.jsxs)("div",{className:"space-y-6",children:[(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,f.jsx)(ke,{children:"Start a project"}),(0,f.jsx)(ke,{variant:"secondary",children:"Book a demo"}),(0,f.jsx)(ke,{variant:"accent",children:"Upgrade"}),(0,f.jsx)(ke,{variant:"outline",children:"Compare plans"}),(0,f.jsx)(ke,{variant:"ghost",children:"Cancel"}),(0,f.jsx)(ke,{variant:"danger",children:"Delete"})]}),(0,f.jsx)(Mi,{}),(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,f.jsx)(ke,{size:"sm",children:"Small"}),(0,f.jsx)(ke,{size:"md",children:"Medium"}),(0,f.jsx)(ke,{size:"lg",children:"Large"}),(0,f.jsx)(ke,{loading:!0,children:"Deploying"}),(0,f.jsx)(ke,{disabled:!0,children:"Disabled"})]})]})}function tw(){return(0,f.jsxs)("div",{className:"space-y-4",children:[(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,f.jsx)(me,{children:"Default"}),(0,f.jsx)(me,{variant:"primary",children:"Primary"}),(0,f.jsx)(me,{variant:"accent",children:"Accent"}),(0,f.jsx)(me,{variant:"success",dot:!0,children:"Active"}),(0,f.jsx)(me,{variant:"warning",children:"Pending"}),(0,f.jsx)(me,{variant:"danger",children:"Failed"}),(0,f.jsx)(me,{variant:"outline",children:"Draft"})]}),(0,f.jsxs)("div",{className:"flex items-center gap-3",children:[(0,f.jsx)("h3",{className:"text-lg font-semibold",children:"Orbit Desk"}),(0,f.jsx)(me,{variant:"success",dot:!0,children:"Live"})]})]})}function aw(){return(0,f.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,f.jsxs)(ir,{interactive:!0,children:[(0,f.jsxs)(wi,{children:[(0,f.jsx)(me,{variant:"primary",children:"ERP"}),(0,f.jsx)(Ni,{children:"Orbit ERP"}),(0,f.jsx)(Ti,{children:"Inventory, payroll and reporting in one workspace for growing teams."})]}),(0,f.jsx)(Pd,{children:(0,f.jsxs)("ul",{className:"space-y-2 text-sm text-[var(--muted)]",children:[(0,f.jsx)("li",{children:"Multi-branch stock control"}),(0,f.jsx)("li",{children:"Attendance to payroll in one run"})]})}),(0,f.jsxs)(Jv,{children:[(0,f.jsx)(ke,{size:"sm",children:"Open module"}),(0,f.jsx)(ke,{size:"sm",variant:"ghost",children:"Docs"})]})]}),(0,f.jsxs)(ir,{children:[(0,f.jsxs)(wi,{children:[(0,f.jsx)(me,{variant:"accent",children:"Sync"}),(0,f.jsx)(Ni,{children:"Orbit Sync"}),(0,f.jsx)(Ti,{children:"Two-way sync between your ERP, CRM and accounting stack."})]}),(0,f.jsxs)(Pd,{className:"space-y-3",children:[(0,f.jsx)(Pa,{value:72,label:"Records synced",showValue:!0,size:"sm"}),(0,f.jsx)("p",{className:"text-xs text-[var(--muted)]",children:"Last run 4 minutes ago \xB7 0 conflicts"})]})]})]})}function lw(){return(0,f.jsxs)("div",{className:"space-y-3",children:[(0,f.jsxs)(Qa,{children:[(0,f.jsx)(Xa,{children:"Scheduled maintenance"}),(0,f.jsx)(Ka,{children:"The payroll module will be read-only on Sunday from 02:00 to 03:00 IST."})]}),(0,f.jsxs)(Qa,{variant:"success",children:[(0,f.jsx)(Xa,{children:"Payment received"}),(0,f.jsx)(Ka,{children:"Invoice #INV-2041 was paid in full."})]}),(0,f.jsxs)(Qa,{variant:"warning",children:[(0,f.jsx)(Xa,{children:"Trial ends in 3 days"}),(0,f.jsx)(Ka,{children:"Add a payment method to keep your workspace active."})]}),(0,f.jsxs)(Qa,{variant:"danger",children:[(0,f.jsx)(Xa,{children:"Could not save changes"}),(0,f.jsx)(Ka,{children:"Check the highlighted fields and try again."})]})]})}function rw(){return(0,f.jsxs)("div",{className:"space-y-5",children:[(0,f.jsxs)("div",{className:"flex items-end gap-3",children:[(0,f.jsx)(rr,{name:"Vivek Chaudhary",size:"sm"}),(0,f.jsx)(rr,{name:"Priya Nair",tone:"accent",size:"md",status:"online"}),(0,f.jsx)(rr,{name:"Rahul Mehta",tone:"muted",size:"lg",status:"away"}),(0,f.jsx)(rr,{name:"Ananya Rao",size:"md",status:"offline"})]}),(0,f.jsxs)("div",{className:"flex items-center gap-3 rounded-xl border border-[var(--border)] p-3",children:[(0,f.jsx)(rr,{name:"Vivek Chaudhary",status:"online"}),(0,f.jsxs)("div",{className:"min-w-0",children:[(0,f.jsx)("p",{className:"truncate text-sm font-medium",children:"Vivek Chaudhary"}),(0,f.jsx)("p",{className:"truncate text-xs text-[var(--muted)]",children:"Frontend developer \xB7 Ahmedabad"})]}),(0,f.jsx)(me,{variant:"primary",className:"ml-auto",children:"Admin"})]})]})}function iw(){return(0,f.jsxs)("div",{className:"space-y-6",children:[(0,f.jsxs)("div",{children:[(0,f.jsx)("p",{className:"text-sm text-[var(--muted-foreground)]",children:"Account details"}),(0,f.jsx)(Mi,{className:"my-4"}),(0,f.jsx)("p",{className:"text-sm text-[var(--muted-foreground)]",children:"Billing preferences"})]}),(0,f.jsx)(Mi,{label:"or"}),(0,f.jsxs)("div",{className:"flex h-10 items-center gap-4 text-sm text-[var(--muted-foreground)]",children:[(0,f.jsx)("span",{children:"Monthly"}),(0,f.jsx)(Mi,{orientation:"vertical"}),(0,f.jsx)("span",{children:"Yearly"})]})]})}function ow(){return(0,f.jsxs)("div",{className:"grid max-w-md gap-4",children:[(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"demo-email",required:!0,hint:"We reply within a day",children:"Work email"}),(0,f.jsx)(Dt,{id:"demo-email",type:"email",placeholder:"you@company.com"})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"demo-search",children:"Search"}),(0,f.jsx)(Dt,{id:"demo-search",placeholder:"Search invoices",startIcon:(0,f.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4","aria-hidden":"true",children:[(0,f.jsx)("circle",{cx:"11",cy:"11",r:"7"}),(0,f.jsx)("path",{d:"m20 20-3.5-3.5"})]})})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"demo-invalid",children:"GSTIN"}),(0,f.jsx)(Dt,{id:"demo-invalid",invalid:!0,defaultValue:"24ABCDE"}),(0,f.jsx)("p",{className:"text-xs text-[var(--danger)]",children:"Enter a valid 15-character GSTIN."})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"demo-disabled",children:"Workspace ID"}),(0,f.jsx)(Dt,{id:"demo-disabled",disabled:!0,defaultValue:"acme-9f2c"})]})]})}function sw(){return(0,f.jsxs)("div",{className:"max-w-md space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"demo-message",hint:"Max 500 characters",children:"Message"}),(0,f.jsx)(xb,{id:"demo-message",placeholder:"Tell us about the project\u2026"})]})}function uw(){return(0,f.jsxs)("div",{className:"grid max-w-md gap-4",children:[(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"demo-plan",children:"Plan"}),(0,f.jsx)(lp,{id:"demo-plan",options:ew,placeholder:"Choose a plan",defaultValue:"growth"})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"demo-team",children:"Team size"}),(0,f.jsx)(lp,{id:"demo-team",defaultValue:"11-50",options:[{label:"1-10 people",value:"1-10"},{label:"11-50 people",value:"11-50"},{label:"51-200 people",value:"51-200"},{label:"200+ people",value:"200+",disabled:!0}]})]})]})}function cw(){return(0,f.jsxs)("div",{className:"max-w-md space-y-5",children:[(0,f.jsx)(Bi,{defaultChecked:!0,label:"Email notifications",description:"Daily digest at 09:00 IST."}),(0,f.jsx)(Bi,{label:"Two-factor authentication",description:"Require a code from your phone at sign-in."}),(0,f.jsx)(Bi,{size:"sm",defaultChecked:!0,label:"Compact rows"}),(0,f.jsx)(Bi,{disabled:!0,label:"Audit log export",description:"Available on the Enterprise plan."})]})}function dw(){return(0,f.jsxs)("div",{className:"grid max-w-md gap-5",children:[(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"label-plain",children:"Workspace name"}),(0,f.jsx)(Dt,{id:"label-plain",placeholder:"Acme Retail"})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"label-required",required:!0,children:"Billing email"}),(0,f.jsx)(Dt,{id:"label-required",type:"email",placeholder:"billing@acme.com"})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsx)(pn,{htmlFor:"label-hint",hint:"Optional",children:"Internal note"}),(0,f.jsx)(Dt,{id:"label-hint",placeholder:"Shown only to your team"})]})]})}function pw(){return(0,f.jsxs)("div",{className:"max-w-md space-y-4",children:[(0,f.jsx)(Si,{defaultChecked:!0,label:"Include archived records",description:"Adds rows that were hidden more than 90 days ago."}),(0,f.jsx)(Si,{label:"Email me a copy"}),(0,f.jsx)(Si,{indeterminate:!0,label:"Select all invoices",description:"12 of 40 selected."}),(0,f.jsx)(Si,{disabled:!0,label:"Auto-approve refunds"})]})}function fw(){return(0,f.jsxs)(Kv,{defaultValue:"pricing",type:"single",children:[(0,f.jsx)(xi,{value:"pricing",title:"How is pricing calculated?",subtitle:"Per workspace, per month",children:"Plans are billed per active user, with volume pricing above 50 seats. Annual billing takes 20% off the monthly rate."}),(0,f.jsx)(xi,{value:"migration",title:"Can we migrate from spreadsheets?",children:"Yes \u2014 import Excel or CSV files and map columns once. Historical payroll runs are preserved with their original approval trail."}),(0,f.jsx)(xi,{value:"security",title:"Where is data stored?",children:"Data stays in the region you choose at sign-up, encrypted at rest with per-tenant keys."}),(0,f.jsx)(xi,{value:"support",title:"Do you offer onboarding?",disabled:!0,children:"Enterprise plans include a dedicated onboarding engineer."})]})}function mw(){return(0,f.jsxs)(bb,{defaultValue:"overview",children:[(0,f.jsxs)(yb,{children:[(0,f.jsx)(Hs,{value:"overview",children:"Overview"}),(0,f.jsx)(Hs,{value:"billing",children:"Billing"}),(0,f.jsx)(Hs,{value:"team",children:"Team"})]}),(0,f.jsx)(_s,{value:"overview",className:"pt-4",children:(0,f.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"4 modules active \xB7 128 employees synced \xB7 last export 2 hours ago."})}),(0,f.jsx)(_s,{value:"billing",className:"pt-4",children:(0,f.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"Growth plan, billed annually. Next invoice \u20B91,84,000 on 1 Jan 2027."})}),(0,f.jsx)(_s,{value:"team",className:"pt-4",children:(0,f.jsx)("p",{className:"text-sm leading-relaxed text-[var(--muted)]",children:"12 members \xB7 3 admins \xB7 2 pending invites."})})]})}function gw(){return(0,f.jsxs)(ob,{children:[(0,f.jsx)(sb,{className:At("danger","md"),children:"Delete workspace"}),(0,f.jsxs)(ub,{children:[(0,f.jsxs)(cb,{children:[(0,f.jsx)(db,{children:"Delete this workspace?"}),(0,f.jsx)(pb,{children:"Every project, invoice and audit record will be removed. This cannot be undone."})]}),(0,f.jsxs)("div",{className:"space-y-2",children:[(0,f.jsxs)(pn,{htmlFor:"demo-confirm",children:["Type ",(0,f.jsx)("span",{className:"font-mono text-[var(--foreground)]",children:"acme-9f2c"})," to confirm"]}),(0,f.jsx)(Dt,{id:"demo-confirm",placeholder:"acme-9f2c"})]}),(0,f.jsxs)(fb,{children:[(0,f.jsx)(ap,{className:At("outline","sm"),children:"Cancel"}),(0,f.jsx)(ap,{className:At("danger","sm"),children:"Delete workspace"})]})]})]})}function hw(){return(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-6",children:[(0,f.jsx)(Ls,{label:"Delete project",children:(0,f.jsx)(ke,{variant:"outline",size:"sm","aria-label":"Delete project",children:"Hover me"})}),(0,f.jsx)(Ls,{label:"Shows below",side:"bottom",children:(0,f.jsx)(ke,{variant:"ghost",size:"sm",children:"Bottom"})}),(0,f.jsx)(Ls,{label:"Focus also reveals this",children:(0,f.jsx)("a",{href:"#top",className:"text-sm text-[var(--primary)] underline underline-offset-4",children:"Keyboard users"})})]})}function vw(){let e=[{id:"INV-2041",client:"Meridian Retail",amount:"\u20B91,24,000",status:"Paid"},{id:"INV-2042",client:"Kavya Textiles",amount:"\u20B986,500",status:"Pending"},{id:"INV-2043",client:"Orbit Logistics",amount:"\u20B92,10,000",status:"Paid"},{id:"INV-2044",client:"Sunrise Foods",amount:"\u20B942,000",status:"Overdue"}],n={Paid:"success",Pending:"warning",Overdue:"danger"};return(0,f.jsxs)(mb,{children:[(0,f.jsx)(vb,{children:"Invoices raised in October 2026."}),(0,f.jsx)(gb,{children:(0,f.jsxs)(rp,{children:[(0,f.jsx)(Oi,{children:"Invoice"}),(0,f.jsx)(Oi,{children:"Client"}),(0,f.jsx)(Oi,{className:"text-right",children:"Amount"}),(0,f.jsx)(Oi,{children:"Status"})]})}),(0,f.jsx)(hb,{children:e.map(t=>(0,f.jsxs)(rp,{children:[(0,f.jsx)(ji,{className:"font-mono text-xs text-[var(--foreground)]",children:t.id}),(0,f.jsx)(ji,{className:"text-[var(--foreground)]",children:t.client}),(0,f.jsx)(ji,{className:"text-right tabular-nums",children:t.amount}),(0,f.jsx)(ji,{children:(0,f.jsx)(me,{variant:n[t.status],dot:!0,children:t.status})})]},t.id))})]})}function bw(){return(0,f.jsxs)("div",{className:"max-w-md space-y-5",children:[(0,f.jsx)(Pa,{value:32,label:"Importing records",showValue:!0}),(0,f.jsx)(Pa,{value:68,label:"Storage used",showValue:!0,tone:"accent"}),(0,f.jsx)(Pa,{value:92,label:"Quota",showValue:!0,tone:"warning"}),(0,f.jsx)(Pa,{value:45,size:"sm"}),(0,f.jsx)(Pa,{value:100,label:"Deploy",showValue:!0,tone:"success"})]})}function yw(){return(0,f.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,f.jsxs)(ir,{children:[(0,f.jsxs)("div",{className:"flex items-center gap-3",children:[(0,f.jsx)(Rt,{variant:"circle"}),(0,f.jsxs)("div",{className:"flex-1 space-y-2",children:[(0,f.jsx)(Rt,{className:"h-3.5 w-1/2"}),(0,f.jsx)(Rt,{className:"h-3 w-1/3"})]})]}),(0,f.jsx)("div",{className:"mt-5",children:(0,f.jsx)(lb,{lines:3})})]}),(0,f.jsx)(Rt,{variant:"card"})]})}function xw(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,f.jsx)(cr,{label:"Full name",allowed:"alpha",transform:"capitalize-words",placeholder:"vivek chaudhary",hint:"Letters only, capitalised as you type",defaultValue:"vivek chaudhary"}),(0,f.jsx)(cr,{label:"Username",allowed:"alphanumeric",allowSpaces:!1,maxLength:16,showCount:!0,placeholder:"vivek_chaudhary"}),(0,f.jsx)(cr,{label:"OTP",allowed:"digits",maxLength:6,showCount:!0,placeholder:"123456",startIcon:(0,f.jsxs)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-4","aria-hidden":"true",children:[(0,f.jsx)("rect",{x:"4",y:"10",width:"16",height:"10",rx:"2"}),(0,f.jsx)("path",{d:"M8 10V7a4 4 0 0 1 8 0v3"})]})}),(0,f.jsx)(cr,{label:"Search invoices",clearable:!0,placeholder:"INV-2041",defaultValue:"INV-2041"}),(0,f.jsx)(cr,{label:"GSTIN",error:"Enter a valid 15-character GSTIN",defaultValue:"24ABCDE",className:"sm:col-span-2"})]})}function ww(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,f.jsx)(ga,{label:"Quantity",min:1,max:99,stepper:!0,defaultValue:4,hint:"Integers only, 1 to 99"}),(0,f.jsx)(ga,{label:"Weight",decimals:2,suffix:"kg",thousandSeparator:!0,defaultValue:1250.5}),(0,f.jsx)(ga,{label:"Discount",decimals:1,max:100,suffix:"%",defaultValue:12.5}),(0,f.jsx)(ga,{label:"Adjustment",allowNegative:!0,defaultValue:-250,hint:"Negatives allowed"}),(0,f.jsx)(ga,{label:"Units sold",thousandSeparator:!0,defaultValue:1245678,className:"sm:col-span-2",hint:"Grouped while blurred: 12,45,678"})]})}function Nw(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,f.jsx)(Ai,{label:"Invoice amount",defaultValue:124e3}),(0,f.jsx)(Ai,{label:"Advance received",defaultValue:42500.5}),(0,f.jsx)(Ai,{label:"Adjustment",allowNegative:!0,defaultValue:-1500,hint:"Refunds can be negative"}),(0,f.jsx)(Ai,{label:"Budget",symbol:"$",decimals:2,defaultValue:9800,hint:"Any symbol"})]})}function Tw(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-5 sm:grid-cols-2",children:[(0,f.jsx)(Bs,{label:"Mobile number",defaultValue:"9876543210",hint:"Digits only, grouped as you type"}),(0,f.jsx)(Bs,{label:"Alternate number",countryCode:"+971",placeholder:"50 123 4567"}),(0,f.jsx)(Bs,{label:"Invalid example",error:"Enter a 10-digit mobile number",defaultValue:"98765",className:"sm:col-span-2"})]})}function Sw(){return(0,f.jsxs)("div",{className:"grid max-w-2xl gap-6 sm:grid-cols-2",children:[(0,f.jsx)(tp,{label:"Password",showStrength:!0,defaultValue:"Vrusha2026!",autoComplete:"new-password"}),(0,f.jsx)(tp,{label:"Confirm password",error:"Passwords do not match",defaultValue:"vrusha2026"})]})}function Cw(){return(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-4",children:[(0,f.jsx)(Ri,{trigger:(0,f.jsxs)(ke,{variant:"outline",size:"sm",children:["Row actions",(0,f.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",className:"size-3.5","aria-hidden":"true",children:(0,f.jsx)("path",{d:"m6 9 6 6 6-6"})})]}),sections:[{heading:"Document",items:[{label:"View",onClick:()=>{}},{label:"Edit",onClick:()=>{},shortcut:"\u2318E"},{label:"Duplicate",onClick:()=>{},disabled:!0}]},{items:[{label:"Archive",onClick:()=>{}},{label:"Delete",onClick:()=>{},danger:!0,separatorBefore:!0}]}]}),(0,f.jsx)(Ri,{align:"start",items:[{label:"Export CSV",onClick:()=>{}},{label:"Export PDF",onClick:()=>{}},{label:"Print",onClick:()=>{},separatorBefore:!0}],trigger:(0,f.jsx)(ke,{variant:"ghost",size:"sm",children:"Export"})})]})}var kw=[{id:"INV-2041",client:"Meridian Retail",amount:124e3,due:"2026-10-12",status:"Paid"},{id:"INV-2042",client:"Kavya Textiles",amount:86500,due:"2026-10-18",status:"Pending"},{id:"INV-2043",client:"Orbit Logistics",amount:21e4,due:"2026-10-21",status:"Paid"},{id:"INV-2044",client:"Sunrise Foods",amount:42e3,due:"2026-09-30",status:"Overdue"},{id:"INV-2045",client:"Anand Motors",amount:318500,due:"2026-11-02",status:"Pending"},{id:"INV-2046",client:"Prakash Pharma",amount:74500,due:"2026-10-28",status:"Paid"},{id:"INV-2047",client:"Nair Interiors",amount:156e3,due:"2026-10-05",status:"Overdue"}],Aw=[{key:"id",header:"Invoice",sortable:!0,className:"font-mono text-xs"},{key:"client",header:"Client",sortable:!0},{key:"amount",header:"Amount",type:"currency",align:"right",sortable:!0},{key:"due",header:"Due",type:"date",hideBelow:"md",sortable:!0},{key:"status",header:"Status",type:"badge",badgeTones:{Paid:"success",Pending:"warning",Overdue:"danger"}}];function Rw(){let[e,n]=Nb.useState(!1);return(0,f.jsxs)("div",{className:"space-y-4",children:[(0,f.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,f.jsx)(ke,{size:"sm",variant:"outline",onClick:()=>n(t=>!t),children:e?"Show rows":"Show loading state"}),(0,f.jsx)("span",{className:"text-xs text-[var(--muted)]",children:"Columns, rows and row actions all come from props."})]}),(0,f.jsx)(ib,{columns:Aw,data:kw,rowKey:"id",caption:"Invoices raised in October 2026.",sortable:!0,pageSize:5,loading:e,empty:"No invoices match this filter.",actions:[{label:"View",onClick:()=>{}},{label:"Edit",onClick:()=>{}},{label:"Delete",onClick:()=>{},danger:!0}]})]})}var Ew={button:nw,badge:tw,card:aw,alert:lw,avatar:rw,separator:iw,input:ow,textarea:sw,select:uw,switch:cw,checkbox:pw,label:dw,accordion:fw,tabs:mw,dialog:gw,tooltip:hw,table:vw,progress:bw,skeleton:yw,"text-input":xw,"number-input":ww,"currency-input":Nw,"phone-input":Tw,"password-input":Sw,"dropdown-menu":Cw,"data-table":Rw};function fr({slug:e}){let n=Ew[e];return n?(0,f.jsx)(n,{}):(0,f.jsx)("p",{className:"text-sm text-[var(--muted)]",children:"No preview for this component yet \u2014 read the code tab for the full API."})}var ce=C(R());function Hi({children:e,className:n="",label:t="Preview"}){return(0,ce.jsxs)("div",{className:"overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]",children:[(0,ce.jsxs)("div",{className:"flex items-center justify-between border-b border-[var(--border)] px-4 py-2",children:[(0,ce.jsx)("span",{className:"text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:t}),(0,ce.jsxs)("span",{className:"flex items-center gap-1.5","aria-hidden":"true",children:[(0,ce.jsx)("span",{className:"size-2 rounded-full bg-[var(--danger)]/50"}),(0,ce.jsx)("span",{className:"size-2 rounded-full bg-[var(--warning)]/50"}),(0,ce.jsx)("span",{className:"size-2 rounded-full bg-[var(--success)]/50"})]})]}),(0,ce.jsx)("div",{className:["bg-dot-pattern relative p-6 sm:p-8",n].filter(Boolean).join(" "),children:e})]})}function Tb({rows:e}){return(0,ce.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,ce.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,ce.jsx)("thead",{children:(0,ce.jsxs)("tr",{className:"bg-[var(--surface-muted)]/60",children:[(0,ce.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Prop"}),(0,ce.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Type"}),(0,ce.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Default"}),(0,ce.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:"Description"})]})}),(0,ce.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(n=>(0,ce.jsxs)("tr",{children:[(0,ce.jsx)("td",{className:"whitespace-nowrap px-4 py-3 font-mono text-xs text-[var(--foreground)]",children:n.name}),(0,ce.jsx)("td",{className:"px-4 py-3 font-mono text-xs text-[var(--primary)]",children:n.type}),(0,ce.jsx)("td",{className:"whitespace-nowrap px-4 py-3 font-mono text-xs text-[var(--muted)]",children:n.defaultValue??"\u2014"}),(0,ce.jsx)("td",{className:"px-4 py-3 text-[var(--muted-foreground)]",children:n.description})]},n.name))})]})})}var Sb={button:{tsx:`import * as React from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'accent'
  | 'danger';

export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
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

const sizes: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg font-bold',
};

/**
 * Class string for the button look, so links can share it:
 * \`<Link href="/demo" className={buttonStyles('primary', 'sm')}>\`
 */
export function buttonStyles(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className = '',
): string {
  return [base, variants[variant], sizes[size], className].filter(Boolean).join(' ');
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner and blocks interaction. */
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  className = '',
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonStyles(variant, size, className)}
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
`,tsxFile:"components/ui/button.tsx",jsxFile:"lib/generated/js/button.jsx",angularFile:"registry/angular/button.component.ts"},badge:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/badge.tsx",jsxFile:"lib/generated/js/badge.jsx",angularFile:"registry/angular/badge.component.ts"},card:{tsx:`import * as React from 'react';

const surface =
  'rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm';

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Adds a hover lift \u2014 use for cards that link somewhere. */
  interactive?: boolean;
};

export function Card({ interactive = false, className = '', ...props }: CardProps) {
  return (
    <div
      className={[
        surface,
        interactive
          ? 'transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md'
          : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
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
`,tsxFile:"components/ui/card.tsx",jsxFile:"lib/generated/js/card.jsx",angularFile:"registry/angular/card.component.ts"},alert:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/avatar.tsx",jsxFile:"lib/generated/js/avatar.jsx",angularFile:"registry/angular/avatar.component.ts"},separator:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/separator.tsx",jsxFile:"lib/generated/js/separator.jsx",angularFile:"registry/angular/separator.component.ts"},input:{tsx:`import * as React from 'react';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Paints the field in the error state and sets aria-invalid. */
  invalid?: boolean;
  /** Icon or text rendered inside the field, before the text. */
  startIcon?: React.ReactNode;
  /** Icon or text rendered inside the field, after the text. */
  endIcon?: React.ReactNode;
}

const field =
  'w-full rounded-xl border bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/70 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-60';

export function Input({
  invalid = false,
  startIcon,
  endIcon,
  className = '',
  ...props
}: InputProps) {
  const tone = invalid
    ? 'border-[var(--danger)]/60 focus:border-[var(--danger)] focus:ring-[var(--danger)]/30'
    : 'border-[var(--border)] focus:border-[var(--primary)] focus:ring-[var(--primary)]/30';

  const input = (
    <input
      aria-invalid={invalid || undefined}
      className={[
        field,
        tone,
        startIcon ? 'pl-10' : '',
        endIcon ? 'pr-10' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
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
`,tsxFile:"components/ui/input.tsx",jsxFile:"lib/generated/js/input.jsx",angularFile:"registry/angular/input.component.ts"},textarea:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/textarea.tsx",jsxFile:"lib/generated/js/textarea.jsx",angularFile:"registry/angular/textarea.component.ts"},select:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/select.tsx",jsxFile:"lib/generated/js/select.jsx",angularFile:"registry/angular/select.component.ts"},switch:{tsx:`'use client';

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
`,tsxFile:"components/ui/switch.tsx",jsxFile:"lib/generated/js/switch.jsx",angularFile:"registry/angular/switch.component.ts"},checkbox:{tsx:`'use client';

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
`,tsxFile:"components/ui/checkbox.tsx",jsxFile:"lib/generated/js/checkbox.jsx",angularFile:"registry/angular/checkbox.component.ts"},label:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/label.tsx",jsxFile:"lib/generated/js/label.jsx",angularFile:"registry/angular/label.component.ts"},accordion:{tsx:`'use client';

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
`,tsxFile:"components/ui/accordion.tsx",jsxFile:"lib/generated/js/accordion.jsx",angularFile:"registry/angular/accordion.component.ts"},tabs:{tsx:`'use client';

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
`,tsxFile:"components/ui/tabs.tsx",jsxFile:"lib/generated/js/tabs.jsx",angularFile:"registry/angular/tabs.component.ts"},dialog:{tsx:`'use client';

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
`,tsxFile:"components/ui/dialog.tsx",jsxFile:"lib/generated/js/dialog.jsx",angularFile:"registry/angular/dialog.component.ts"},tooltip:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/tooltip.tsx",jsxFile:"lib/generated/js/tooltip.jsx",angularFile:"registry/angular/tooltip.directive.ts"},table:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/table.tsx",jsxFile:"lib/generated/js/table.jsx",angularFile:"registry/angular/table.component.ts"},progress:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/progress.tsx",jsxFile:"lib/generated/js/progress.jsx",angularFile:"registry/angular/progress.component.ts"},skeleton:{tsx:`import * as React from 'react';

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
`,tsxFile:"components/ui/skeleton.tsx",jsxFile:"lib/generated/js/skeleton.jsx",angularFile:"registry/angular/skeleton.component.ts"},"text-input":{tsx:`'use client';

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
`,tsxFile:"components/ui/text-input.tsx",jsxFile:"lib/generated/js/text-input.jsx",angularFile:"registry/angular/text-input.component.ts"},"number-input":{tsx:`'use client';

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
`,tsxFile:"components/ui/number-input.tsx",jsxFile:"lib/generated/js/number-input.jsx",angularFile:"registry/angular/number-input.component.ts"},"currency-input":{tsx:`'use client';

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
`,tsxFile:"components/ui/currency-input.tsx",jsxFile:"lib/generated/js/currency-input.jsx",angularFile:"registry/angular/currency-input.component.ts"},"phone-input":{tsx:`'use client';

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
`,tsxFile:"components/ui/phone-input.tsx",jsxFile:"lib/generated/js/phone-input.jsx",angularFile:"registry/angular/phone-input.component.ts"},"password-input":{tsx:`'use client';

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
`,tsxFile:"components/ui/password-input.tsx",jsxFile:"lib/generated/js/password-input.jsx",angularFile:"registry/angular/password-input.component.ts"},"dropdown-menu":{tsx:`'use client';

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
`,tsxFile:"components/ui/dropdown-menu.tsx",jsxFile:"lib/generated/js/dropdown-menu.jsx",angularFile:"registry/angular/dropdown-menu.component.ts"},"data-table":{tsx:`'use client';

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
`,tsxFile:"components/ui/data-table.tsx",jsxFile:"lib/generated/js/data-table.jsx",angularFile:"registry/angular/data-table.component.ts"}};var el={readme:`# UI Farm

A component library you own: source files for React, Next.js and Angular that you add to
your project instead of installing as a package.

UI Farm is not a package you install. It is a set of single-file components and a
documentation site: you open a component, take its source file, and add it to your own
project. From that moment the code is yours \u2014 edit it, extend it, delete the parts you
do not use. There is no runtime dependency, no version to keep in sync, and no breaking
release that can break your layout.

**26 components \xB7 78 source files \xB7 0 dependencies.**

**Live site:** <https://chaudharyvivek1.github.io/ui-farm/> \u2014 the landing page, a live showcase of all
26 components and the documentation, as one static site. It is built from this repository by \`docs/\`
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
| Forms | Input, Text Input, Number Input, Currency Input, Phone Input, Password Input, Textarea, Select, Switch, Checkbox, Label |
| Feedback | Alert, Dialog, Tooltip, Progress, Skeleton |
| Navigation | Accordion, Tabs, Dropdown Menu |
| Data | Table, Data Table |

Each documentation page contains a live preview, the three code variants with a copy
button, a props table, "when to use it" guidance and the accessibility behaviour.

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
  registry.ts                    metadata for every component: props, a11y, guidance
  snippets.ts                    loads and highlights the three code variants
  highlight.ts                   Shiki, dual light/dark theme
  usage.ts                       short usage example per component
  generated/js/                  JavaScript variants (generated \u2014 do not edit)
registry/
  angular/                       Angular standalone components
  ejs/                           Express + EJS partials, layout and example app
  css/ui-farm.css                plain-CSS build (semantic uif-* classes)
  bootstrap/ui-farm-bootstrap.css  maps the tokens onto Bootstrap 5 variables
  mui/theme.ts                   Material UI theme built from the same palette
  theme.css                      the token file consumers copy
scripts/
  build-snippets.mjs             TSX \u2192 JSX via esbuild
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
   \`...props\` spread onto the root element.
2. Add an entry to \`lib/registry.ts\` (summary, props, accessibility notes, Angular
   file name).
3. Add the Angular version at \`registry/angular/<name>.component.ts\`.
4. Add a preview to \`components/site/demos.tsx\` and a short example to \`lib/usage.ts\`.
5. Run \`npm run sync && npm run dev\` and check both themes.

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
| \`#/components\` | all 26 components, each card a live preview of the real component, with search and category filters |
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
`,architecture:`# Architecture

The repository is two things at once: the component library and the site that
documents it. This note explains how the two are connected.

## One source of truth

\`components/ui/*.tsx\` is the only place a component is written. Three artifacts are
derived from it:

1. **The live preview** \u2014 imported directly by \`components/site/demos.tsx\`.
2. **The TypeScript snippet** \u2014 the file is read from disk and highlighted at build
   time.
3. **The JavaScript snippet** \u2014 generated by \`scripts/build-snippets.mjs\`.

The Angular variants in \`registry/angular/\` are written by hand; they cannot be
generated from React, but they reuse the exact same Tailwind class strings so the
rendered result is identical.

## Snippet pipeline

\`\`\`
components/ui/button.tsx
        \u2502
        \u251C\u2500\u2500 esbuild transform (loader: tsx, jsx: preserve)  \u2192  lib/generated/js/button.jsx
        \u2502
        \u2514\u2500\u2500 readFile + Shiki                                 \u2192  highlighted HTML
\`\`\`

\`lib/snippets.ts\` resolves the three variants for a slug:

| Variant | Source path | Shiki language |
| --- | --- | --- |
| React + TypeScript | \`components/ui/<slug>.tsx\` | \`tsx\` |
| React + JavaScript | \`lib/generated/js/<slug>.jsx\` | \`jsx\` |
| Angular | \`registry/angular/<angularFile>\` | \`ts\` |

Everything happens on the server at build time. The pages are static; the only client
JavaScript on a component page is the code tab switcher and the copy button.

## Highlighting

\`lib/highlight.ts\` creates one Shiki highlighter for the whole build and emits **both**
themes into the markup (\`--shiki-light\` and \`--shiki-dark\` CSS variables). Switching
theme is a CSS attribute change \u2014 no re-highlight, no hydration cost.

Two settings matter here. \`defaultColor: false\` stops Shiki from writing inline
\`color\` and \`background-color\`, which would otherwise pin every block to the light
theme and beat the stylesheet. The JavaScript regex engine replaces the default
WebAssembly one, so \`next build\` stays inside roughly 1 GB of memory.

## Registry

\`lib/registry.ts\` is a typed array of \`ComponentMeta\`. It is the single input for:

- the sidebar groups (\`getComponentsByCategory\`)
- the component index page
- \`generateStaticParams\` for \`/docs/components/[slug]\`
- the props table, accessibility list and previous/next navigation

Adding a component to the library without adding it here means it will not be
reachable from the docs.

## Rendering model

- Pages under \`app/docs/**\` are Server Components.
- \`components/site/demos.tsx\` is a Client Component \u2014 it holds interactive demos.
- \`components/site/code-tabs.tsx\` is a Client Component \u2014 tab state and clipboard.
- \`components/ui/**\` is mostly framework-agnostic function components; the six
  interactive ones declare \`'use client'\` themselves.

## Styling

Tailwind v4 via \`@tailwindcss/postcss\`. The tokens are declared in \`app/globals.css\`
and exposed as utilities with \`@theme inline\`, but the components themselves use
arbitrary values (\`bg-[var(--surface)]\`) so they need no Tailwind configuration when
copied into another project.
`,adding:`# Adding a component

The library follows the same five steps for every component. Keeping them in order
means the docs page, the props table and the Angular variant stay consistent.

## 1. Write the React source

Create \`components/ui/<name>.tsx\`. Conventions:

- Plain function components. No classes, no \`forwardRef\` \u2014 React 19 passes \`ref\`
  through props, so \`{...props}\` on the root element is enough.
- Named exports for the component and any sub-parts; a default export as well.
- Spread \`...props\` onto the root element so \`id\`, \`aria-*\` and data attributes work.
- Build class strings by joining arrays \u2014 no \`clsx\` or \`tailwind-merge\` dependency:

  \`\`\`tsx
  className={[base, variants[variant], sizes[size], className].filter(Boolean).join(' ')}
  \`\`\`

- Read colours from tokens: \`bg-[var(--surface)]\`, \`text-[var(--muted)]\`. Never a raw
  hex value.
- Add \`'use client'\` only if the component uses state, effects or event handlers.
- Keep the file self-contained: imports from \`react\` and sibling UI files only.

## 2. Register it

Add an entry to \`components\` in \`lib/registry.ts\`:

\`\`\`ts
{
  slug: 'toast',
  name: 'Toast',
  category: 'Feedback',
  summary: 'One line shown in the corner after an action.',
  overview: 'Two or three sentences on the component and its trade-offs.',
  whenToUse: ['After a save or delete.', 'When the result matters but the page should not move.'],
  client: true,                       // omit if no 'use client'
  angularFile: 'toast.component.ts',
  exports: ['Toast'],
  props: [{ name: 'tone', type: "'info' | 'danger'", defaultValue: "'info'", description: 'Colour of the toast.' }],
  accessibility: ['role="status" so it is announced politely.'],
}
\`\`\`

The entry drives the sidebar, the component index, the props table, the
\`'use client'\` badge and the previous/next links. Nothing else needs editing.

## 3. Add the Angular variant

Create \`registry/angular/<name>.component.ts\`:

- \`standalone: true\`, \`selector: 'uif-<name>'\`.
- Signals: \`input()\` for props, \`model()\` for two-way bindings.
- \`@if\` / \`@for\` control flow, not \`*ngIf\` / \`*ngFor\`.
- Form controls implement \`ControlValueAccessor\` and provide \`NG_VALUE_ACCESSOR\`
  with \`forwardRef\`.
- Same Tailwind classes as the React version, so the two look identical.

## 4. Add the preview and the example

- \`components/site/demos.tsx\` \u2014 a \`Demo<Name>\` function and an entry in the \`demos\`
  map. Cover the variants a developer is most likely to need.
- \`lib/usage.ts\` \u2014 a short, realistic example (10\u201315 lines) shown under **Usage**.

## 5. Regenerate and check

\`\`\`bash
npm run sync     # TypeScript \u2192 JavaScript snippets
npm run dev      # check the page in both themes
npm run build    # catches type errors and broken imports
\`\`\`

## Definition of done

- [ ] Component page renders with a live preview
- [ ] All three tabs show code and copy works
- [ ] Props table matches the implementation
- [ ] Accessibility notes are true \u2014 verify with keyboard only
- [ ] Works in dark and light
- [ ] \`npm run build\` passes
`,theming:"# Theming\n\nUI Farm reads every colour, radius and shadow from CSS variables. Nothing is\nhard-coded inside a component, which is why the same markup works in React and in\nAngular and why both themes work without duplicating classes.\n\n## Setup\n\nCopy `registry/theme.css` into your project and import it **after** Tailwind:\n\n```css\n/* globals.css */\n@import \"tailwindcss\";   /* Tailwind v4 */\n@import \"./theme.css\";   /* UI Farm tokens */\n```\n\nWith Tailwind v3, add the same import to your existing entry stylesheet, after\n`@tailwind base`.\n\n## Token reference\n\n| Token | Dark | Light | Used for |\n| --- | --- | --- | --- |\n| `--background` | `#020817` | `#ffffff` | Page background |\n| `--foreground` | `#f8fafc` | `#0f172a` | Primary text |\n| `--surface` | `#0f172a` | `#f8fafc` | Cards, panels, fields |\n| `--surface-muted` | `#1e293b` | `#f1f5f9` | Hover states, chips, table headers |\n| `--border` | `rgba(148,163,184,.15)` | `rgba(15,23,42,.1)` | Every hairline |\n| `--primary` | `#3b82f6` | `#2563eb` | Primary actions, links, focus rings |\n| `--primary-foreground` | `#ffffff` | `#ffffff` | Text on primary |\n| `--secondary` | `#0ea5e9` | `#0284c7` | Secondary actions |\n| `--accent` | `#14b8a6` | `#0d9488` | Highlights, confirmations |\n| `--muted` | `#94a3b8` | `#64748b` | Secondary text, icons |\n| `--muted-foreground` | `#cbd5e1` | `#475569` | Body copy on a surface |\n| `--danger` | `#ef4444` | `#dc2626` | Errors, destructive actions |\n| `--success` | `#22c55e` | `#16a34a` | Success states |\n| `--warning` | `#f59e0b` | `#d97706` | Cautions |\n\nRadii: `--radius-sm` 0.5rem, `--radius-md` 0.75rem, `--radius-lg` 1rem,\n`--radius-xl` 1.5rem. Shadows: `--shadow-sm`, `--shadow-md`, `--shadow-lg`.\n\n## Dark and light\n\nDark is the default (`:root`). Light is applied with `data-theme=\"light\"` on the\n`<html>` element. Set it before the first paint so there is no flash:\n\n```tsx\n// app/layout.tsx\nconst themeScript = `(function(){try{\n  var t = localStorage.getItem('ui-farm-theme');\n  if (t === 'light' || (!t && window.matchMedia('(prefers-color-scheme: light)').matches)) {\n    document.documentElement.dataset.theme = 'light';\n  } else {\n    document.documentElement.dataset.theme = 'dark';\n  }\n}catch(e){document.documentElement.dataset.theme='dark';}})();`;\n\n<html lang=\"en\" data-theme=\"dark\" suppressHydrationWarning>\n  <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>\n  <body>{children}</body>\n</html>\n```\n\nToggling at runtime:\n\n```ts\nconst next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';\ndocument.documentElement.dataset.theme = next;\nlocalStorage.setItem('ui-farm-theme', next);\n```\n\n## Changing the brand colour\n\nOverride the variables after the token import \u2014 no component edits:\n\n```css\n:root {\n  --primary: #7c3aed;\n  --primary-foreground: #ffffff;\n}\n\n[data-theme=\"light\"] {\n  --primary: #6d28d9;\n}\n```\n\n## Tailwind notes\n\n- **Tailwind v4** \u2014 expose the tokens as utilities with `@theme inline` if you want\n  `bg-surface` / `text-muted` shorthand. Optional: the components use arbitrary\n  values (`bg-[var(--surface)]`) and need no config.\n- **Tailwind v3.4+** \u2014 works unchanged, no `tailwind.config` changes.\n- Do **not** add `darkMode: 'class'` expecting the components to need it; they switch\n  through variables, not `dark:` variants.\n",ejs:"# EJS templates\n\nServer-rendered partials for Express + EJS. Every template takes locals (props)\nwith sensible defaults, so you can include one with a single value or with a\nfull set.\n\n## Setup\n\n```js\n// app.js\nimport express from 'express';\nimport path from 'node:path';\n\nconst app = express();\napp.set('view engine', 'ejs');\napp.set('views', path.join(process.cwd(), 'views'));\napp.use(express.static('public'));\napp.use(express.urlencoded({ extended: true }));\n\napp.get('/invoices', (req, res) => {\n  res.render('invoices', {\n    title: 'Invoices',\n    rows: invoices,\n  });\n});\n```\n\nCopy `registry/css/ui-farm.css` to `public/css/ui-farm.css`, then copy the\npartials you need into `views/partials/`.\n\n## Layout\n\n```ejs\n<%- include('layout', {\n  title: 'Invoices',\n  content: '<h1>Invoices</h1>',\n  nav: include('partials/nav', { brand: 'Acme', links: [\n    { label: 'Invoices', href: '/invoices', active: true },\n    { label: 'Clients', href: '/clients' },\n  ]}),\n}) %>\n```\n\nBecause `content` is a string, the common pattern is to build the body in a\nseparate partial and pass it in, or to use the layout as a wrapper with\n`<%- include('partials/page-header', {...}) %>` inside your own `views/page.ejs`.\n\n## Partials and their locals\n\n| Partial | Locals |\n| --- | --- |\n| `layout.ejs` | `title`, `description`, `theme` (dark/light), `stylesheet`, `nav`, `content`, `footer` |\n| `partials/nav.ejs` | `brand`, `home`, `links[{label,href,active}]`, `actions` (html) |\n| `partials/footer.ejs` | `brand`, `year` |\n| `partials/page-header.ejs` | `title`, `subtitle`, `actions` (html) |\n| `partials/breadcrumbs.ejs` | `items[{label,href}]` |\n| `partials/button.ejs` | `label`, `href`, `variant`, `size`, `type`, `name`, `value`, `disabled`, `icon` |\n| `partials/badge.ejs` | `label`, `tone`, `dot` |\n| `partials/card.ejs` | `title`, `description`, `body` (html), `footer` (html), `interactive` |\n| `partials/alert.ejs` | `tone` (info/success/warning/danger), `title`, `message` (html) |\n| `partials/field.ejs` | `name`, `label`, `type`, `value`, `placeholder`, `hint`, `error`, `required`, `prefix`, `suffix`, `options`, `rows`, `step`, `min`, `max`, `maxlength`, `showCounter` |\n| `partials/table.ejs` | `columns[{key,label,align,type}]`, `rows`, `caption`, `empty`, `actions[{label,href,danger}]`, `striped`, `dense` |\n| `partials/pagination.ejs` | `page`, `pageCount`, `total`, `pageSize`, `baseUrl` |\n| `partials/menu.ejs` | `label`, `items[{label,href,danger,disabled}]` |\n| `partials/modal.ejs` | `id`, `title`, `body` (html), `confirmLabel`, `cancelLabel` |\n| `partials/stats.ejs` | `items[{label,value}]` |\n| `partials/empty-state.ejs` | `title`, `text`, `actionLabel`, `actionHref` |\n\n## Example: a table page\n\n```ejs\n<%- include('partials/page-header', {\n  title: 'Invoices',\n  subtitle: 'October 2026',\n  actions: include('partials/button', { label: 'New invoice', href: '/invoices/new' }),\n}) %>\n\n<%- include('partials/table', {\n  caption: 'Invoices raised in October 2026.',\n  columns: [\n    { key: 'id', label: 'Invoice', type: 'text' },\n    { key: 'client', label: 'Client', type: 'text' },\n    { key: 'amount', label: 'Amount', type: 'currency', align: 'right' },\n    { key: 'due', label: 'Due', type: 'date' },\n    { key: 'status', label: 'Status', type: 'badge' },\n  ],\n  rows: invoices,\n  actions: [\n    { label: 'View', href: '/invoices/:id' },\n    { label: 'Delete', href: '/invoices/:id/delete', danger: true },\n  ],\n}) %>\n```\n\n`type` controls formatting: `currency` renders \u20B9 with Indian grouping, `date`\nrenders `12 Oct 2026`, `badge` renders a status pill. `:id` in an action href is\nreplaced with `row.id`.\n\n## Notes\n\n- No client JavaScript is required. The menu uses `<details>`, the modal uses\n  native `<dialog>`, and the table is plain markup.\n- Number and currency fields are plain inputs with `inputmode` set. For live\n  formatting, add a small script using the same helpers as the React build\n  (`components/ui/input-utils.ts` is dependency-free and can be imported by a\n  bundler, or copied into `public/js`).\n- Every partial escapes output with `<%= %>`; use `<%- %>` only for the locals\n  documented as HTML.\n",changelog:`# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[semantic versioning](https://semver.org/).

## [Unreleased]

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
`};var op={dark:[{name:"--background",value:"#020817"},{name:"--foreground",value:"#f8fafc"},{name:"--surface",value:"#0f172a"},{name:"--surface-muted",value:"#1e293b"},{name:"--border",value:"rgba(148, 163, 184, 0.15)"},{name:"--primary",value:"#3b82f6"},{name:"--primary-foreground",value:"#ffffff"},{name:"--secondary",value:"#0ea5e9"},{name:"--secondary-foreground",value:"#ffffff"},{name:"--accent",value:"#14b8a6"},{name:"--accent-foreground",value:"#ffffff"},{name:"--muted",value:"#94a3b8"},{name:"--muted-foreground",value:"#cbd5e1"},{name:"--danger",value:"#ef4444"},{name:"--success",value:"#22c55e"},{name:"--warning",value:"#f59e0b"},{name:"--radius-sm",value:"0.5rem"},{name:"--radius-md",value:"0.75rem"},{name:"--radius-lg",value:"1rem"},{name:"--radius-xl",value:"1.5rem"},{name:"--shadow-sm",value:"0 1px 2px 0 rgb(0 0 0 / 0.05)"},{name:"--shadow-md",value:"0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"},{name:"--shadow-lg",value:"0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)"},{name:"--shadow-glow",value:"0 4px 14px 0 rgb(59 130 246 / 0.39)"}],light:[{name:"--background",value:"#ffffff"},{name:"--foreground",value:"#0f172a"},{name:"--surface",value:"#f8fafc"},{name:"--surface-muted",value:"#f1f5f9"},{name:"--border",value:"rgba(15, 23, 42, 0.1)"},{name:"--primary",value:"#2563eb"},{name:"--primary-foreground",value:"#ffffff"},{name:"--secondary",value:"#0284c7"},{name:"--secondary-foreground",value:"#ffffff"},{name:"--accent",value:"#0d9488"},{name:"--accent-foreground",value:"#ffffff"},{name:"--muted",value:"#64748b"},{name:"--muted-foreground",value:"#475569"},{name:"--danger",value:"#dc2626"},{name:"--success",value:"#16a34a"},{name:"--warning",value:"#d97706"},{name:"--shadow-glow",value:"0 4px 14px 0 rgb(37 99 235 / 0.28)"}]};var Ae={commit:"7b62f2b",builtAt:"2026-12-25T16:15:04.907Z",components:26,files:{tsx:26,jsx:26,angular:26,total:78},ejs:16,categories:26};var al=C(Ne(),1);function dp(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var tl=dp();function Db(e){tl=e}var Vi={exec:()=>null};function J(e,n=""){let t=typeof e=="string"?e:e.source,a={replace:(l,r)=>{let i=typeof r=="string"?r:r.source;return i=i.replace(tn.caret,"$1"),t=t.replace(l,i),a},getRegex:()=>new RegExp(t,n)};return a}var tn={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}#`),htmlBeginRegex:e=>new RegExp(`^ {0,${Math.min(3,e-1)}}<(?:[a-z].*>|!--)`,"i")},Ow=/^(?:[ \t]*(?:\n|$))+/,jw=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Hw=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,Ui=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,_w=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,pp=/(?:[*+-]|\d{1,9}[.)])/,zb=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Mb=J(zb).replace(/bull/g,pp).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),Lw=J(zb).replace(/bull/g,pp).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),fp=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,Vw=/^[^\n]+/,mp=/(?!\s*\])(?:\\.|[^\[\]\\])+/,Uw=J(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",mp).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Iw=J(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,pp).getRegex(),Zs="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",gp=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,qw=J("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",gp).replace("tag",Zs).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Bb=J(fp).replace("hr",Ui).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Zs).getRegex(),Gw=J(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Bb).getRegex(),hp={blockquote:Gw,code:jw,def:Uw,fences:Hw,heading:_w,hr:Ui,html:qw,lheading:Mb,list:Iw,newline:Ow,paragraph:Bb,table:Vi,text:Vw},Cb=J("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",Ui).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Zs).getRegex(),Yw={...hp,lheading:Lw,table:Cb,paragraph:J(fp).replace("hr",Ui).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Cb).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",Zs).getRegex()},Zw={...hp,html:J(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",gp).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Vi,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:J(fp).replace("hr",Ui).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Mb).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Qw=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Xw=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Ob=/^( {2,}|\\)\n(?!\s*$)/,Kw=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Qs=/[\p{P}\p{S}]/u,vp=/[\s\p{P}\p{S}]/u,jb=/[^\s\p{P}\p{S}]/u,Fw=J(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,vp).getRegex(),Hb=/(?!~)[\p{P}\p{S}]/u,Jw=/(?!~)[\s\p{P}\p{S}]/u,$w=/(?:[^\s\p{P}\p{S}]|~)/u,Pw=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,_b=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,Ww=J(_b,"u").replace(/punct/g,Qs).getRegex(),eN=J(_b,"u").replace(/punct/g,Hb).getRegex(),Lb="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",nN=J(Lb,"gu").replace(/notPunctSpace/g,jb).replace(/punctSpace/g,vp).replace(/punct/g,Qs).getRegex(),tN=J(Lb,"gu").replace(/notPunctSpace/g,$w).replace(/punctSpace/g,Jw).replace(/punct/g,Hb).getRegex(),aN=J("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,jb).replace(/punctSpace/g,vp).replace(/punct/g,Qs).getRegex(),lN=J(/\\(punct)/,"gu").replace(/punct/g,Qs).getRegex(),rN=J(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),iN=J(gp).replace("(?:-->|$)","-->").getRegex(),oN=J("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",iN).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),qs=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,sN=J(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",qs).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),Vb=J(/^!?\[(label)\]\[(ref)\]/).replace("label",qs).replace("ref",mp).getRegex(),Ub=J(/^!?\[(ref)\](?:\[\])?/).replace("ref",mp).getRegex(),uN=J("reflink|nolink(?!\\()","g").replace("reflink",Vb).replace("nolink",Ub).getRegex(),bp={_backpedal:Vi,anyPunctuation:lN,autolink:rN,blockSkip:Pw,br:Ob,code:Xw,del:Vi,emStrongLDelim:Ww,emStrongRDelimAst:nN,emStrongRDelimUnd:aN,escape:Qw,link:sN,nolink:Ub,punctuation:Fw,reflink:Vb,reflinkSearch:uN,tag:oN,text:Kw,url:Vi},cN={...bp,link:J(/^!?\[(label)\]\((.*?)\)/).replace("label",qs).getRegex(),reflink:J(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",qs).getRegex()},sp={...bp,emStrongRDelimAst:tN,emStrongLDelim:eN,url:J(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},dN={...sp,br:J(Ob).replace("{2,}","*").getRegex(),text:J(sp.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Us={normal:hp,gfm:Yw,pedantic:Zw},_i={normal:bp,gfm:sp,breaks:dN,pedantic:cN},pN={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},kb=e=>pN[e];function ct(e,n){if(n){if(tn.escapeTest.test(e))return e.replace(tn.escapeReplace,kb)}else if(tn.escapeTestNoEncode.test(e))return e.replace(tn.escapeReplaceNoEncode,kb);return e}function Ab(e){try{e=encodeURI(e).replace(tn.percentDecode,"%")}catch{return null}return e}function Rb(e,n){let t=e.replace(tn.findPipe,(r,i,o)=>{let s=!1,u=i;for(;--u>=0&&o[u]==="\\";)s=!s;return s?"|":" |"}),a=t.split(tn.splitPipe),l=0;if(a[0].trim()||a.shift(),a.length>0&&!a.at(-1)?.trim()&&a.pop(),n)if(a.length>n)a.splice(n);else for(;a.length<n;)a.push("");for(;l<a.length;l++)a[l]=a[l].trim().replace(tn.slashPipe,"|");return a}function Li(e,n,t){let a=e.length;if(a===0)return"";let l=0;for(;l<a;){let r=e.charAt(a-l-1);if(r===n&&!t)l++;else if(r!==n&&t)l++;else break}return e.slice(0,a-l)}function fN(e,n){if(e.indexOf(n[1])===-1)return-1;let t=0;for(let a=0;a<e.length;a++)if(e[a]==="\\")a++;else if(e[a]===n[0])t++;else if(e[a]===n[1]&&(t--,t<0))return a;return t>0?-2:-1}function Eb(e,n,t,a,l){let r=n.href,i=n.title||null,o=e[1].replace(l.other.outputLinkReplace,"$1");a.state.inLink=!0;let s={type:e[0].charAt(0)==="!"?"image":"link",raw:t,href:r,title:i,text:o,tokens:a.inlineTokens(o)};return a.state.inLink=!1,s}function mN(e,n,t){let a=e.match(t.other.indentCodeCompensation);if(a===null)return n;let l=a[1];return n.split(`
`).map(r=>{let i=r.match(t.other.beginningSpace);if(i===null)return r;let[o]=i;return o.length>=l.length?r.slice(l.length):r}).join(`
`)}var Gs=class{options;rules;lexer;constructor(e){this.options=e||tl}space(e){let n=this.rules.block.newline.exec(e);if(n&&n[0].length>0)return{type:"space",raw:n[0]}}code(e){let n=this.rules.block.code.exec(e);if(n){let t=n[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:n[0],codeBlockStyle:"indented",text:this.options.pedantic?t:Li(t,`
`)}}}fences(e){let n=this.rules.block.fences.exec(e);if(n){let t=n[0],a=mN(t,n[3]||"",this.rules);return{type:"code",raw:t,lang:n[2]?n[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):n[2],text:a}}}heading(e){let n=this.rules.block.heading.exec(e);if(n){let t=n[2].trim();if(this.rules.other.endingHash.test(t)){let a=Li(t,"#");(this.options.pedantic||!a||this.rules.other.endingSpaceChar.test(a))&&(t=a.trim())}return{type:"heading",raw:n[0],depth:n[1].length,text:t,tokens:this.lexer.inline(t)}}}hr(e){let n=this.rules.block.hr.exec(e);if(n)return{type:"hr",raw:Li(n[0],`
`)}}blockquote(e){let n=this.rules.block.blockquote.exec(e);if(n){let t=Li(n[0],`
`).split(`
`),a="",l="",r=[];for(;t.length>0;){let i=!1,o=[],s;for(s=0;s<t.length;s++)if(this.rules.other.blockquoteStart.test(t[s]))o.push(t[s]),i=!0;else if(!i)o.push(t[s]);else break;t=t.slice(s);let u=o.join(`
`),d=u.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");a=a?`${a}
${u}`:u,l=l?`${l}
${d}`:d;let v=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(d,r,!0),this.lexer.state.top=v,t.length===0)break;let p=r.at(-1);if(p?.type==="code")break;if(p?.type==="blockquote"){let h=p,x=h.raw+`
`+t.join(`
`),w=this.blockquote(x);r[r.length-1]=w,a=a.substring(0,a.length-h.raw.length)+w.raw,l=l.substring(0,l.length-h.text.length)+w.text;break}else if(p?.type==="list"){let h=p,x=h.raw+`
`+t.join(`
`),w=this.list(x);r[r.length-1]=w,a=a.substring(0,a.length-p.raw.length)+w.raw,l=l.substring(0,l.length-h.raw.length)+w.raw,t=x.substring(r.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:a,tokens:r,text:l}}}list(e){let n=this.rules.block.list.exec(e);if(n){let t=n[1].trim(),a=t.length>1,l={type:"list",raw:"",ordered:a,start:a?+t.slice(0,-1):"",loose:!1,items:[]};t=a?`\\d{1,9}\\${t.slice(-1)}`:`\\${t}`,this.options.pedantic&&(t=a?t:"[*+-]");let r=this.rules.other.listItemRegex(t),i=!1;for(;e;){let s=!1,u="",d="";if(!(n=r.exec(e))||this.rules.block.hr.test(e))break;u=n[0],e=e.substring(u.length);let v=n[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,g=>" ".repeat(3*g.length)),p=e.split(`
`,1)[0],h=!v.trim(),x=0;if(this.options.pedantic?(x=2,d=v.trimStart()):h?x=n[1].length+1:(x=n[2].search(this.rules.other.nonSpaceChar),x=x>4?1:x,d=v.slice(x),x+=n[1].length),h&&this.rules.other.blankLine.test(p)&&(u+=p+`
`,e=e.substring(p.length+1),s=!0),!s){let g=this.rules.other.nextBulletRegex(x),m=this.rules.other.hrRegex(x),b=this.rules.other.fencesBeginRegex(x),y=this.rules.other.headingBeginRegex(x),T=this.rules.other.htmlBeginRegex(x);for(;e;){let D=e.split(`
`,1)[0],S;if(p=D,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,"  "),S=p):S=p.replace(this.rules.other.tabCharGlobal,"    "),b.test(p)||y.test(p)||T.test(p)||g.test(p)||m.test(p))break;if(S.search(this.rules.other.nonSpaceChar)>=x||!p.trim())d+=`
`+S.slice(x);else{if(h||v.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||b.test(v)||y.test(v)||m.test(v))break;d+=`
`+p}!h&&!p.trim()&&(h=!0),u+=D+`
`,e=e.substring(D.length+1),v=S.slice(x)}}l.loose||(i?l.loose=!0:this.rules.other.doubleBlankLine.test(u)&&(i=!0));let w=null,k;this.options.gfm&&(w=this.rules.other.listIsTask.exec(d),w&&(k=w[0]!=="[ ] ",d=d.replace(this.rules.other.listReplaceTask,""))),l.items.push({type:"list_item",raw:u,task:!!w,checked:k,loose:!1,text:d,tokens:[]}),l.raw+=u}let o=l.items.at(-1);if(o)o.raw=o.raw.trimEnd(),o.text=o.text.trimEnd();else return;l.raw=l.raw.trimEnd();for(let s=0;s<l.items.length;s++)if(this.lexer.state.top=!1,l.items[s].tokens=this.lexer.blockTokens(l.items[s].text,[]),!l.loose){let u=l.items[s].tokens.filter(v=>v.type==="space"),d=u.length>0&&u.some(v=>this.rules.other.anyLine.test(v.raw));l.loose=d}if(l.loose)for(let s=0;s<l.items.length;s++)l.items[s].loose=!0;return l}}html(e){let n=this.rules.block.html.exec(e);if(n)return{type:"html",block:!0,raw:n[0],pre:n[1]==="pre"||n[1]==="script"||n[1]==="style",text:n[0]}}def(e){let n=this.rules.block.def.exec(e);if(n){let t=n[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),a=n[2]?n[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",l=n[3]?n[3].substring(1,n[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):n[3];return{type:"def",tag:t,raw:n[0],href:a,title:l}}}table(e){let n=this.rules.block.table.exec(e);if(!n||!this.rules.other.tableDelimiter.test(n[2]))return;let t=Rb(n[1]),a=n[2].replace(this.rules.other.tableAlignChars,"").split("|"),l=n[3]?.trim()?n[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],r={type:"table",raw:n[0],header:[],align:[],rows:[]};if(t.length===a.length){for(let i of a)this.rules.other.tableAlignRight.test(i)?r.align.push("right"):this.rules.other.tableAlignCenter.test(i)?r.align.push("center"):this.rules.other.tableAlignLeft.test(i)?r.align.push("left"):r.align.push(null);for(let i=0;i<t.length;i++)r.header.push({text:t[i],tokens:this.lexer.inline(t[i]),header:!0,align:r.align[i]});for(let i of l)r.rows.push(Rb(i,r.header.length).map((o,s)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:r.align[s]})));return r}}lheading(e){let n=this.rules.block.lheading.exec(e);if(n)return{type:"heading",raw:n[0],depth:n[2].charAt(0)==="="?1:2,text:n[1],tokens:this.lexer.inline(n[1])}}paragraph(e){let n=this.rules.block.paragraph.exec(e);if(n){let t=n[1].charAt(n[1].length-1)===`
`?n[1].slice(0,-1):n[1];return{type:"paragraph",raw:n[0],text:t,tokens:this.lexer.inline(t)}}}text(e){let n=this.rules.block.text.exec(e);if(n)return{type:"text",raw:n[0],text:n[0],tokens:this.lexer.inline(n[0])}}escape(e){let n=this.rules.inline.escape.exec(e);if(n)return{type:"escape",raw:n[0],text:n[1]}}tag(e){let n=this.rules.inline.tag.exec(e);if(n)return!this.lexer.state.inLink&&this.rules.other.startATag.test(n[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(n[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(n[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(n[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:n[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:n[0]}}link(e){let n=this.rules.inline.link.exec(e);if(n){let t=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(t)){if(!this.rules.other.endAngleBracket.test(t))return;let r=Li(t.slice(0,-1),"\\");if((t.length-r.length)%2===0)return}else{let r=fN(n[2],"()");if(r===-2)return;if(r>-1){let o=(n[0].indexOf("!")===0?5:4)+n[1].length+r;n[2]=n[2].substring(0,r),n[0]=n[0].substring(0,o).trim(),n[3]=""}}let a=n[2],l="";if(this.options.pedantic){let r=this.rules.other.pedanticHrefTitle.exec(a);r&&(a=r[1],l=r[3])}else l=n[3]?n[3].slice(1,-1):"";return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(t)?a=a.slice(1):a=a.slice(1,-1)),Eb(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,"$1"),title:l&&l.replace(this.rules.inline.anyPunctuation,"$1")},n[0],this.lexer,this.rules)}}reflink(e,n){let t;if((t=this.rules.inline.reflink.exec(e))||(t=this.rules.inline.nolink.exec(e))){let a=(t[2]||t[1]).replace(this.rules.other.multipleSpaceGlobal," "),l=n[a.toLowerCase()];if(!l){let r=t[0].charAt(0);return{type:"text",raw:r,text:r}}return Eb(t,l,t[0],this.lexer,this.rules)}}emStrong(e,n,t=""){let a=this.rules.inline.emStrongLDelim.exec(e);if(!a||a[3]&&t.match(this.rules.other.unicodeAlphaNumeric))return;if(!(a[1]||a[2]||"")||!t||this.rules.inline.punctuation.exec(t)){let r=[...a[0]].length-1,i,o,s=r,u=0,d=a[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(d.lastIndex=0,n=n.slice(-1*e.length+r);(a=d.exec(n))!=null;){if(i=a[1]||a[2]||a[3]||a[4]||a[5]||a[6],!i)continue;if(o=[...i].length,a[3]||a[4]){s+=o;continue}else if((a[5]||a[6])&&r%3&&!((r+o)%3)){u+=o;continue}if(s-=o,s>0)continue;o=Math.min(o,o+s+u);let v=[...a[0]][0].length,p=e.slice(0,r+a.index+v+o);if(Math.min(r,o)%2){let x=p.slice(1,-1);return{type:"em",raw:p,text:x,tokens:this.lexer.inlineTokens(x)}}let h=p.slice(2,-2);return{type:"strong",raw:p,text:h,tokens:this.lexer.inlineTokens(h)}}}}codespan(e){let n=this.rules.inline.code.exec(e);if(n){let t=n[2].replace(this.rules.other.newLineCharGlobal," "),a=this.rules.other.nonSpaceChar.test(t),l=this.rules.other.startingSpaceChar.test(t)&&this.rules.other.endingSpaceChar.test(t);return a&&l&&(t=t.substring(1,t.length-1)),{type:"codespan",raw:n[0],text:t}}}br(e){let n=this.rules.inline.br.exec(e);if(n)return{type:"br",raw:n[0]}}del(e){let n=this.rules.inline.del.exec(e);if(n)return{type:"del",raw:n[0],text:n[2],tokens:this.lexer.inlineTokens(n[2])}}autolink(e){let n=this.rules.inline.autolink.exec(e);if(n){let t,a;return n[2]==="@"?(t=n[1],a="mailto:"+t):(t=n[1],a=t),{type:"link",raw:n[0],text:t,href:a,tokens:[{type:"text",raw:t,text:t}]}}}url(e){let n;if(n=this.rules.inline.url.exec(e)){let t,a;if(n[2]==="@")t=n[0],a="mailto:"+t;else{let l;do l=n[0],n[0]=this.rules.inline._backpedal.exec(n[0])?.[0]??"";while(l!==n[0]);t=n[0],n[1]==="www."?a="http://"+n[0]:a=n[0]}return{type:"link",raw:n[0],text:t,href:a,tokens:[{type:"text",raw:t,text:t}]}}}inlineText(e){let n=this.rules.inline.text.exec(e);if(n){let t=this.lexer.state.inRawBlock;return{type:"text",raw:n[0],text:n[0],escaped:t}}}},Mt=class up{tokens;options;state;tokenizer;inlineQueue;constructor(n){this.tokens=[],this.tokens.links=Object.create(null),this.options=n||tl,this.options.tokenizer=this.options.tokenizer||new Gs,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:tn,block:Us.normal,inline:_i.normal};this.options.pedantic?(t.block=Us.pedantic,t.inline=_i.pedantic):this.options.gfm&&(t.block=Us.gfm,this.options.breaks?t.inline=_i.breaks:t.inline=_i.gfm),this.tokenizer.rules=t}static get rules(){return{block:Us,inline:_i}}static lex(n,t){return new up(t).lex(n)}static lexInline(n,t){return new up(t).inlineTokens(n)}lex(n){n=n.replace(tn.carriageReturn,`
`),this.blockTokens(n,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){let a=this.inlineQueue[t];this.inlineTokens(a.src,a.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(n,t=[],a=!1){for(this.options.pedantic&&(n=n.replace(tn.tabCharGlobal,"    ").replace(tn.spaceLine,""));n;){let l;if(this.options.extensions?.block?.some(i=>(l=i.call({lexer:this},n,t))?(n=n.substring(l.raw.length),t.push(l),!0):!1))continue;if(l=this.tokenizer.space(n)){n=n.substring(l.raw.length);let i=t.at(-1);l.raw.length===1&&i!==void 0?i.raw+=`
`:t.push(l);continue}if(l=this.tokenizer.code(n)){n=n.substring(l.raw.length);let i=t.at(-1);i?.type==="paragraph"||i?.type==="text"?(i.raw+=`
`+l.raw,i.text+=`
`+l.text,this.inlineQueue.at(-1).src=i.text):t.push(l);continue}if(l=this.tokenizer.fences(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.heading(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.hr(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.blockquote(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.list(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.html(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.def(n)){n=n.substring(l.raw.length);let i=t.at(-1);i?.type==="paragraph"||i?.type==="text"?(i.raw+=`
`+l.raw,i.text+=`
`+l.raw,this.inlineQueue.at(-1).src=i.text):this.tokens.links[l.tag]||(this.tokens.links[l.tag]={href:l.href,title:l.title});continue}if(l=this.tokenizer.table(n)){n=n.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.lheading(n)){n=n.substring(l.raw.length),t.push(l);continue}let r=n;if(this.options.extensions?.startBlock){let i=1/0,o=n.slice(1),s;this.options.extensions.startBlock.forEach(u=>{s=u.call({lexer:this},o),typeof s=="number"&&s>=0&&(i=Math.min(i,s))}),i<1/0&&i>=0&&(r=n.substring(0,i+1))}if(this.state.top&&(l=this.tokenizer.paragraph(r))){let i=t.at(-1);a&&i?.type==="paragraph"?(i.raw+=`
`+l.raw,i.text+=`
`+l.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text):t.push(l),a=r.length!==n.length,n=n.substring(l.raw.length);continue}if(l=this.tokenizer.text(n)){n=n.substring(l.raw.length);let i=t.at(-1);i?.type==="text"?(i.raw+=`
`+l.raw,i.text+=`
`+l.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text):t.push(l);continue}if(n){let i="Infinite loop on byte: "+n.charCodeAt(0);if(this.options.silent){console.error(i);break}else throw new Error(i)}}return this.state.top=!0,t}inline(n,t=[]){return this.inlineQueue.push({src:n,tokens:t}),t}inlineTokens(n,t=[]){let a=n,l=null;if(this.tokens.links){let o=Object.keys(this.tokens.links);if(o.length>0)for(;(l=this.tokenizer.rules.inline.reflinkSearch.exec(a))!=null;)o.includes(l[0].slice(l[0].lastIndexOf("[")+1,-1))&&(a=a.slice(0,l.index)+"["+"a".repeat(l[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(l=this.tokenizer.rules.inline.anyPunctuation.exec(a))!=null;)a=a.slice(0,l.index)+"++"+a.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(l=this.tokenizer.rules.inline.blockSkip.exec(a))!=null;)a=a.slice(0,l.index)+"["+"a".repeat(l[0].length-2)+"]"+a.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let r=!1,i="";for(;n;){r||(i=""),r=!1;let o;if(this.options.extensions?.inline?.some(u=>(o=u.call({lexer:this},n,t))?(n=n.substring(o.raw.length),t.push(o),!0):!1))continue;if(o=this.tokenizer.escape(n)){n=n.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.tag(n)){n=n.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.link(n)){n=n.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.reflink(n,this.tokens.links)){n=n.substring(o.raw.length);let u=t.at(-1);o.type==="text"&&u?.type==="text"?(u.raw+=o.raw,u.text+=o.text):t.push(o);continue}if(o=this.tokenizer.emStrong(n,a,i)){n=n.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.codespan(n)){n=n.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.br(n)){n=n.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.del(n)){n=n.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.autolink(n)){n=n.substring(o.raw.length),t.push(o);continue}if(!this.state.inLink&&(o=this.tokenizer.url(n))){n=n.substring(o.raw.length),t.push(o);continue}let s=n;if(this.options.extensions?.startInline){let u=1/0,d=n.slice(1),v;this.options.extensions.startInline.forEach(p=>{v=p.call({lexer:this},d),typeof v=="number"&&v>=0&&(u=Math.min(u,v))}),u<1/0&&u>=0&&(s=n.substring(0,u+1))}if(o=this.tokenizer.inlineText(s)){n=n.substring(o.raw.length),o.raw.slice(-1)!=="_"&&(i=o.raw.slice(-1)),r=!0;let u=t.at(-1);u?.type==="text"?(u.raw+=o.raw,u.text+=o.text):t.push(o);continue}if(n){let u="Infinite loop on byte: "+n.charCodeAt(0);if(this.options.silent){console.error(u);break}else throw new Error(u)}}return t}},Ys=class{options;parser;constructor(e){this.options=e||tl}space(e){return""}code({text:e,lang:n,escaped:t}){let a=(n||"").match(tn.notSpaceStart)?.[0],l=e.replace(tn.endingNewline,"")+`
`;return a?'<pre><code class="language-'+ct(a)+'">'+(t?l:ct(l,!0))+`</code></pre>
`:"<pre><code>"+(t?l:ct(l,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}heading({tokens:e,depth:n}){return`<h${n}>${this.parser.parseInline(e)}</h${n}>
`}hr(e){return`<hr>
`}list(e){let n=e.ordered,t=e.start,a="";for(let i=0;i<e.items.length;i++){let o=e.items[i];a+=this.listitem(o)}let l=n?"ol":"ul",r=n&&t!==1?' start="'+t+'"':"";return"<"+l+r+`>
`+a+"</"+l+`>
`}listitem(e){let n="";if(e.task){let t=this.checkbox({checked:!!e.checked});e.loose?e.tokens[0]?.type==="paragraph"?(e.tokens[0].text=t+" "+e.tokens[0].text,e.tokens[0].tokens&&e.tokens[0].tokens.length>0&&e.tokens[0].tokens[0].type==="text"&&(e.tokens[0].tokens[0].text=t+" "+ct(e.tokens[0].tokens[0].text),e.tokens[0].tokens[0].escaped=!0)):e.tokens.unshift({type:"text",raw:t+" ",text:t+" ",escaped:!0}):n+=t+" "}return n+=this.parser.parse(e.tokens,!!e.loose),`<li>${n}</li>
`}checkbox({checked:e}){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let n="",t="";for(let l=0;l<e.header.length;l++)t+=this.tablecell(e.header[l]);n+=this.tablerow({text:t});let a="";for(let l=0;l<e.rows.length;l++){let r=e.rows[l];t="";for(let i=0;i<r.length;i++)t+=this.tablecell(r[i]);a+=this.tablerow({text:t})}return a&&(a=`<tbody>${a}</tbody>`),`<table>
<thead>
`+n+`</thead>
`+a+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let n=this.parser.parseInline(e.tokens),t=e.header?"th":"td";return(e.align?`<${t} align="${e.align}">`:`<${t}>`)+n+`</${t}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${ct(e,!0)}</code>`}br(e){return"<br>"}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:n,tokens:t}){let a=this.parser.parseInline(t),l=Ab(e);if(l===null)return a;e=l;let r='<a href="'+e+'"';return n&&(r+=' title="'+ct(n)+'"'),r+=">"+a+"</a>",r}image({href:e,title:n,text:t,tokens:a}){a&&(t=this.parser.parseInline(a,this.parser.textRenderer));let l=Ab(e);if(l===null)return ct(t);e=l;let r=`<img src="${e}" alt="${t}"`;return n&&(r+=` title="${ct(n)}"`),r+=">",r}text(e){return"tokens"in e&&e.tokens?this.parser.parseInline(e.tokens):"escaped"in e&&e.escaped?e.text:ct(e.text)}},yp=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return""+e}image({text:e}){return""+e}br(){return""}},Bt=class cp{options;renderer;textRenderer;constructor(n){this.options=n||tl,this.options.renderer=this.options.renderer||new Ys,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new yp}static parse(n,t){return new cp(t).parse(n)}static parseInline(n,t){return new cp(t).parseInline(n)}parse(n,t=!0){let a="";for(let l=0;l<n.length;l++){let r=n[l];if(this.options.extensions?.renderers?.[r.type]){let o=r,s=this.options.extensions.renderers[o.type].call({parser:this},o);if(s!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(o.type)){a+=s||"";continue}}let i=r;switch(i.type){case"space":{a+=this.renderer.space(i);continue}case"hr":{a+=this.renderer.hr(i);continue}case"heading":{a+=this.renderer.heading(i);continue}case"code":{a+=this.renderer.code(i);continue}case"table":{a+=this.renderer.table(i);continue}case"blockquote":{a+=this.renderer.blockquote(i);continue}case"list":{a+=this.renderer.list(i);continue}case"html":{a+=this.renderer.html(i);continue}case"paragraph":{a+=this.renderer.paragraph(i);continue}case"text":{let o=i,s=this.renderer.text(o);for(;l+1<n.length&&n[l+1].type==="text";)o=n[++l],s+=`
`+this.renderer.text(o);t?a+=this.renderer.paragraph({type:"paragraph",raw:s,text:s,tokens:[{type:"text",raw:s,text:s,escaped:!0}]}):a+=s;continue}default:{let o='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return a}parseInline(n,t=this.renderer){let a="";for(let l=0;l<n.length;l++){let r=n[l];if(this.options.extensions?.renderers?.[r.type]){let o=this.options.extensions.renderers[r.type].call({parser:this},r);if(o!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(r.type)){a+=o||"";continue}}let i=r;switch(i.type){case"escape":{a+=t.text(i);break}case"html":{a+=t.html(i);break}case"link":{a+=t.link(i);break}case"image":{a+=t.image(i);break}case"strong":{a+=t.strong(i);break}case"em":{a+=t.em(i);break}case"codespan":{a+=t.codespan(i);break}case"br":{a+=t.br(i);break}case"del":{a+=t.del(i);break}case"text":{a+=t.text(i);break}default:{let o='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return a}},Is=class{options;block;constructor(e){this.options=e||tl}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}provideLexer(){return this.block?Mt.lex:Mt.lexInline}provideParser(){return this.block?Bt.parse:Bt.parseInline}},gN=class{defaults=dp();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=Bt;Renderer=Ys;TextRenderer=yp;Lexer=Mt;Tokenizer=Gs;Hooks=Is;constructor(...e){this.use(...e)}walkTokens(e,n){let t=[];for(let a of e)switch(t=t.concat(n.call(this,a)),a.type){case"table":{let l=a;for(let r of l.header)t=t.concat(this.walkTokens(r.tokens,n));for(let r of l.rows)for(let i of r)t=t.concat(this.walkTokens(i.tokens,n));break}case"list":{let l=a;t=t.concat(this.walkTokens(l.items,n));break}default:{let l=a;this.defaults.extensions?.childTokens?.[l.type]?this.defaults.extensions.childTokens[l.type].forEach(r=>{let i=l[r].flat(1/0);t=t.concat(this.walkTokens(i,n))}):l.tokens&&(t=t.concat(this.walkTokens(l.tokens,n)))}}return t}use(...e){let n=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(t=>{let a={...t};if(a.async=this.defaults.async||a.async||!1,t.extensions&&(t.extensions.forEach(l=>{if(!l.name)throw new Error("extension name required");if("renderer"in l){let r=n.renderers[l.name];r?n.renderers[l.name]=function(...i){let o=l.renderer.apply(this,i);return o===!1&&(o=r.apply(this,i)),o}:n.renderers[l.name]=l.renderer}if("tokenizer"in l){if(!l.level||l.level!=="block"&&l.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let r=n[l.level];r?r.unshift(l.tokenizer):n[l.level]=[l.tokenizer],l.start&&(l.level==="block"?n.startBlock?n.startBlock.push(l.start):n.startBlock=[l.start]:l.level==="inline"&&(n.startInline?n.startInline.push(l.start):n.startInline=[l.start]))}"childTokens"in l&&l.childTokens&&(n.childTokens[l.name]=l.childTokens)}),a.extensions=n),t.renderer){let l=this.defaults.renderer||new Ys(this.defaults);for(let r in t.renderer){if(!(r in l))throw new Error(`renderer '${r}' does not exist`);if(["options","parser"].includes(r))continue;let i=r,o=t.renderer[i],s=l[i];l[i]=(...u)=>{let d=o.apply(l,u);return d===!1&&(d=s.apply(l,u)),d||""}}a.renderer=l}if(t.tokenizer){let l=this.defaults.tokenizer||new Gs(this.defaults);for(let r in t.tokenizer){if(!(r in l))throw new Error(`tokenizer '${r}' does not exist`);if(["options","rules","lexer"].includes(r))continue;let i=r,o=t.tokenizer[i],s=l[i];l[i]=(...u)=>{let d=o.apply(l,u);return d===!1&&(d=s.apply(l,u)),d}}a.tokenizer=l}if(t.hooks){let l=this.defaults.hooks||new Is;for(let r in t.hooks){if(!(r in l))throw new Error(`hook '${r}' does not exist`);if(["options","block"].includes(r))continue;let i=r,o=t.hooks[i],s=l[i];Is.passThroughHooks.has(r)?l[i]=u=>{if(this.defaults.async)return Promise.resolve(o.call(l,u)).then(v=>s.call(l,v));let d=o.call(l,u);return s.call(l,d)}:l[i]=(...u)=>{let d=o.apply(l,u);return d===!1&&(d=s.apply(l,u)),d}}a.hooks=l}if(t.walkTokens){let l=this.defaults.walkTokens,r=t.walkTokens;a.walkTokens=function(i){let o=[];return o.push(r.call(this,i)),l&&(o=o.concat(l.call(this,i))),o}}this.defaults={...this.defaults,...a}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,n){return Mt.lex(e,n??this.defaults)}parser(e,n){return Bt.parse(e,n??this.defaults)}parseMarkdown(e){return(t,a)=>{let l={...a},r={...this.defaults,...l},i=this.onError(!!r.silent,!!r.async);if(this.defaults.async===!0&&l.async===!1)return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof t>"u"||t===null)return i(new Error("marked(): input parameter is undefined or null"));if(typeof t!="string")return i(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(t)+", string expected"));r.hooks&&(r.hooks.options=r,r.hooks.block=e);let o=r.hooks?r.hooks.provideLexer():e?Mt.lex:Mt.lexInline,s=r.hooks?r.hooks.provideParser():e?Bt.parse:Bt.parseInline;if(r.async)return Promise.resolve(r.hooks?r.hooks.preprocess(t):t).then(u=>o(u,r)).then(u=>r.hooks?r.hooks.processAllTokens(u):u).then(u=>r.walkTokens?Promise.all(this.walkTokens(u,r.walkTokens)).then(()=>u):u).then(u=>s(u,r)).then(u=>r.hooks?r.hooks.postprocess(u):u).catch(i);try{r.hooks&&(t=r.hooks.preprocess(t));let u=o(t,r);r.hooks&&(u=r.hooks.processAllTokens(u)),r.walkTokens&&this.walkTokens(u,r.walkTokens);let d=s(u,r);return r.hooks&&(d=r.hooks.postprocess(d)),d}catch(u){return i(u)}}}onError(e,n){return t=>{if(t.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let a="<p>An error occurred:</p><pre>"+ct(t.message+"",!0)+"</pre>";return n?Promise.resolve(a):a}if(n)return Promise.reject(t);throw t}}},nl=new gN;function F(e,n){return nl.parse(e,n)}F.options=F.setOptions=function(e){return nl.setOptions(e),F.defaults=nl.defaults,Db(F.defaults),F};F.getDefaults=dp;F.defaults=tl;F.use=function(...e){return nl.use(...e),F.defaults=nl.defaults,Db(F.defaults),F};F.walkTokens=function(e,n){return nl.walkTokens(e,n)};F.parseInline=nl.parseInline;F.Parser=Bt;F.parser=Bt.parse;F.Renderer=Ys;F.TextRenderer=yp;F.Lexer=Mt;F.lexer=Mt.lex;F.Tokenizer=Gs;F.Hooks=Is;F.parse=F;var lT=F.options,rT=F.setOptions,iT=F.use,oT=F.walkTokens,sT=F.parseInline;var uT=Bt.parse,cT=Mt.lex;var Qe=C(R(),1);function hN({text:e,label:n="Copy"}){let[t,a]=al.useState(!1);return(0,Qe.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard?.writeText(e).then(()=>{a(!0),window.setTimeout(()=>a(!1),1400)},()=>{})},className:"rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--muted)] transition hover:border-[var(--primary)]/50 hover:text-[var(--foreground)]",children:t?"Copied":n})}function mr({code:e,filename:n,maxHeight:t=420}){return(0,Qe.jsxs)("div",{className:"overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]",children:[(0,Qe.jsxs)("div",{className:"flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-2",children:[(0,Qe.jsx)("span",{className:"truncate font-mono text-[11px] text-[var(--muted)]",children:n??"code"}),(0,Qe.jsx)(hN,{text:e})]}),(0,Qe.jsx)("pre",{className:"overflow-auto p-4 font-mono text-[12.5px] leading-relaxed text-[var(--foreground)]",style:{maxHeight:t},children:(0,Qe.jsx)("code",{children:e})})]})}function Ib({tabs:e,active:n,onChange:t}){return(0,Qe.jsx)("div",{role:"tablist",className:"flex flex-wrap gap-1.5",children:e.map(a=>{let l=a.id===n;return(0,Qe.jsx)("button",{role:"tab","aria-selected":l,type:"button",onClick:()=>t(a.id),className:["rounded-lg border px-3 py-1.5 text-xs font-medium transition",l?"border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--foreground)]":"border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:a.label},a.id)})})}function gr({eyebrow:e,title:n,lead:t,id:a}){return(0,Qe.jsxs)("div",{id:a,className:"mb-8 max-w-2xl scroll-mt-24",children:[e?(0,Qe.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--primary)]",children:e}):null,(0,Qe.jsx)("h2",{className:"text-2xl font-bold tracking-tight sm:text-3xl",children:n}),t?(0,Qe.jsx)("p",{className:"mt-3 text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:t}):null]})}function ll({source:e}){let n=al.useMemo(()=>{let t=F.parse(e??"",{gfm:!0,breaks:!1,async:!1});return typeof t=="string"?t.replace(/(src|href)="docs\//g,'$1="./'):""},[e]);return(0,Qe.jsx)("div",{className:"md",dangerouslySetInnerHTML:{__html:n}})}function qb(){let[e,n]=al.useState(()=>typeof document>"u"?"dark":document.documentElement.dataset.theme==="light"?"light":"dark");return al.useEffect(()=>{document.documentElement.dataset.theme=e;try{window.localStorage.setItem("ui-farm-theme",e)}catch{}},[e]),{theme:e,toggle:()=>n(t=>t==="dark"?"light":"dark")}}var c=C(R(),1),vN=["Foundation","Forms","Feedback","Navigation","Data"],bN={Foundation:"primary",Forms:"accent",Feedback:"warning",Navigation:"success",Data:"outline"};function Gb(e){return We.find(n=>n.slug===e)}function yN({category:e}){return(0,c.jsx)(me,{variant:bN[e]??"default",dot:!0,children:e})}function Yb({c:e}){return(0,c.jsxs)("a",{href:`#/component/${e.slug}`,className:"group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--primary)]/40 hover:shadow-md",children:[(0,c.jsx)("div",{className:"bg-dot-pattern flex h-44 items-center justify-center overflow-hidden p-4",children:(0,c.jsx)("div",{className:"pointer-events-none max-h-full w-full origin-center scale-[0.82] overflow-hidden",children:(0,c.jsx)(fr,{slug:e.slug})})}),(0,c.jsxs)("div",{className:"flex flex-1 flex-col gap-1.5 border-t border-[var(--border)] p-4",children:[(0,c.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold tracking-tight",children:e.name}),(0,c.jsx)("span",{className:"text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]",children:e.category})]}),(0,c.jsx)("p",{className:"text-[13px] leading-relaxed text-[var(--muted)]",children:e.summary})]})]})}function Zb(){let e=["button","badge","card","alert","input","tabs"].map(Gb).filter(Boolean),n=[{title:"Copy, do not install",body:"Every component is one file. Open it, copy it into your project, and it is yours \u2014 no runtime dependency, no version to keep in sync, no breaking release that can break your layout."},{title:"Three variants, one source",body:"React + TypeScript is the source of truth. The JavaScript build is generated from it by esbuild, and the Angular build is a standalone component with signals \u2014 so the three cannot drift."},{title:"Four styling systems",body:"Tailwind utilities, a plain-CSS build, Bootstrap 5 classes and a Material UI theme. All four read the same token names, so colours match across a page that mixes them."},{title:"Docs with live previews",body:"Each of the 26 pages has a live preview, the three code variants with a copy button, a props table, when-to-use guidance and the accessibility behaviour."},{title:"Server-rendered templates",body:`${Ae.ejs} EJS partials for Express \u2014 layout, nav, footer, forms, table, modal \u2014 that need no client JavaScript: the menu is a <details> element and the modal is a native <dialog>.`},{title:"Accessible by default",body:"Real <button> elements, focus-visible rings on both themes, aria-busy while loading, labelled form fields, keyboard-driven dialog, menu, tabs and accordion."}];return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("section",{className:"relative overflow-hidden border-b border-[var(--border)]",children:[(0,c.jsx)("div",{className:"bg-grid-pattern pointer-events-none absolute inset-0 opacity-60","aria-hidden":"true"}),(0,c.jsxs)("div",{className:"relative mx-auto grid max-w-7xl items-start gap-12 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_1fr]",children:[(0,c.jsxs)("div",{children:[(0,c.jsxs)("div",{className:"mb-5 flex flex-wrap gap-2",children:[(0,c.jsx)(me,{variant:"primary",dot:!0,children:"v0.1"}),(0,c.jsxs)(me,{children:[Ae.components," components"]}),(0,c.jsxs)(me,{variant:"accent",children:[Ae.files.total," source files"]}),(0,c.jsx)(me,{variant:"outline",children:"0 dependencies"})]}),(0,c.jsxs)("h1",{className:"text-4xl font-bold tracking-tight sm:text-6xl",children:["Components you ",(0,c.jsx)("span",{className:"text-[var(--primary)]",children:"own"}),"."]}),(0,c.jsx)("p",{className:"mt-5 max-w-xl text-lg leading-relaxed text-[var(--muted-foreground)]",children:"UI Farm is not a package you install. It is a set of single-file components and a documentation site: open a component, take its source file, and add it to your own project. From that moment the code is yours \u2014 edit it, extend it, delete the parts you do not use."}),(0,c.jsxs)("div",{className:"mt-8 flex flex-wrap gap-3",children:[(0,c.jsxs)("a",{href:"#/components",className:At("primary","lg"),children:["Browse ",Ae.components," components"]}),(0,c.jsx)("a",{href:"#/docs",className:At("outline","lg"),children:"Read the docs"})]}),(0,c.jsx)("p",{className:"mt-6 font-mono text-xs text-[var(--muted)]",children:"npm run dev \xB7 localhost:3000 in the repo \xB7 this page is the static showcase"})]}),(0,c.jsxs)("div",{className:"space-y-4",children:[(0,c.jsx)(Hi,{label:"live \xB7 button",children:(0,c.jsx)(fr,{slug:"button"})}),(0,c.jsxs)("div",{className:"grid gap-4 sm:grid-cols-2",children:[(0,c.jsx)(Hi,{label:"live \xB7 badge",children:(0,c.jsx)(fr,{slug:"badge"})}),(0,c.jsx)(Hi,{label:"live \xB7 alert",children:(0,c.jsx)(fr,{slug:"alert"})})]})]})]})]}),(0,c.jsx)("section",{className:"border-b border-[var(--border)] bg-[var(--surface)]/40",children:(0,c.jsx)("div",{className:"mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 sm:px-6 md:grid-cols-5",children:[[Ae.components,"components"],[Ae.files.total,"source files"],["3","variants \u2014 TSX, JSX, Angular"],["4","styling systems"],["0","runtime dependencies"]].map(([t,a])=>(0,c.jsxs)("div",{children:[(0,c.jsx)("div",{className:"text-3xl font-bold tracking-tight",children:t}),(0,c.jsx)("div",{className:"mt-1 text-[12px] leading-snug text-[var(--muted)]",children:a})]},String(a)))})}),(0,c.jsxs)("section",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(gr,{eyebrow:"Why copy-paste",title:"A library you own, not a dependency you rent",lead:"No package, no version to keep in sync, no breaking release. The trade is that the code lives in your repo \u2014 which is the point."}),(0,c.jsx)("div",{className:"grid gap-4 md:grid-cols-2 lg:grid-cols-3",children:n.map(t=>(0,c.jsx)(ir,{children:(0,c.jsxs)(wi,{children:[(0,c.jsx)(Ni,{className:"text-[17px]",children:t.title}),(0,c.jsx)(Ti,{children:t.body})]})},t.title))})]}),(0,c.jsx)("section",{className:"border-y border-[var(--border)] bg-[var(--surface)]/30",children:(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(gr,{eyebrow:"Live, not screenshots",title:"Every component on this page is the real component",lead:"These are the same files you copy into your project, bundled from the ui-farm repository at build time."}),(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-3",children:e.map(t=>(0,c.jsx)(Yb,{c:t},t.slug))}),(0,c.jsx)("div",{className:"mt-8",children:(0,c.jsxs)("a",{href:"#/components",className:At("outline","md"),children:["See all ",Ae.components," components \u2192"]})})]})}),(0,c.jsxs)("section",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(gr,{eyebrow:"How it works",title:"Three steps, no install step",lead:"Pick a component, copy its file, import it. The token file is the only shared piece."}),(0,c.jsxs)("div",{className:"grid gap-6 lg:grid-cols-2",children:[(0,c.jsx)("ol",{className:"space-y-5",children:[["Pick a component","Open the component page and look at the live preview. Every variant and size is rendered, not described."],["Copy the file","Take the React + TypeScript source, the generated JavaScript, or the Angular standalone component. The copy button is on every code block."],["Own it","The file is now in your repo. Edit the classes, delete the branches you do not use, rename the props. Nothing else imports it."]].map(([t,a],l)=>(0,c.jsxs)("li",{className:"flex gap-4",children:[(0,c.jsx)("span",{className:"grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--primary)]/15 text-sm font-bold text-[var(--primary)]",children:l+1}),(0,c.jsxs)("div",{children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold",children:t}),(0,c.jsx)("p",{className:"mt-1 text-sm leading-relaxed text-[var(--muted)]",children:a})]})]},t))}),(0,c.jsx)(mr,{filename:"your-app/page.tsx",code:`import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary" size="md">Save changes</Button>
      <Button variant="outline">Cancel</Button>
      <Badge variant="success" dot>Live</Badge>
    </div>
  );
}`})]})]}),(0,c.jsx)("section",{className:"border-t border-[var(--border)] bg-[var(--surface)]/30",children:(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-16 sm:px-6",children:[(0,c.jsx)(gr,{eyebrow:"Documentation",title:"Everything is written down"}),(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-4",children:[["Getting started","The copy-paste model, the token file, the first component.","#/docs/start"],["Styling systems","Tailwind, plain CSS, Bootstrap 5, Material UI \u2014 and how they agree.","#/docs/styling"],["Theming","Tokens, dark and light, and how to change the palette.","#/docs/theming"],["Architecture","How the three variants stay in sync.","#/docs/architecture"]].map(([t,a,l])=>(0,c.jsxs)("a",{href:l,className:"rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--primary)]/40",children:[(0,c.jsx)("h3",{className:"text-[15px] font-bold",children:t}),(0,c.jsx)("p",{className:"mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]",children:a})]},t))})]})})]})}function Qb(){let[e,n]=hr.useState(""),[t,a]=hr.useState("All"),l=We.filter(r=>{let i=t==="All"||r.category===t,o=e.trim().toLowerCase(),s=!o||r.name.toLowerCase().includes(o)||r.slug.includes(o)||r.summary.toLowerCase().includes(o)||r.overview.toLowerCase().includes(o);return i&&s});return(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-12 sm:px-6",children:[(0,c.jsx)(gr,{eyebrow:`${Ae.components} components \xB7 ${Ae.files.total} source files`,title:"Components",lead:"Every card is a live preview of the real component. Click one for the preview, the three code variants, the props table and the accessibility notes."}),(0,c.jsxs)("div",{className:"mb-8 flex flex-col gap-3 sm:flex-row sm:items-center",children:[(0,c.jsx)("input",{type:"search",value:e,onChange:r=>n(r.target.value),placeholder:"Search components\u2026","aria-label":"Search components",className:"w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm outline-none transition focus:border-[var(--primary)]/60 sm:max-w-xs"}),(0,c.jsx)("div",{className:"flex flex-wrap gap-1.5",children:["All",...vN].map(r=>{let i=t===r,o=r==="All"?We.length:We.filter(s=>s.category===r).length;return(0,c.jsxs)("button",{type:"button",onClick:()=>a(r),className:["rounded-full border px-3 py-1.5 text-xs font-medium transition",i?"border-[var(--primary)]/50 bg-[var(--primary)]/10 text-[var(--foreground)]":"border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:[r," ",(0,c.jsx)("span",{className:"opacity-60",children:o})]},r)})})]}),l.length===0?(0,c.jsxs)("p",{className:"text-sm text-[var(--muted)]",children:["No component matches \u201C",e,"\u201D."]}):(0,c.jsx)("div",{className:"grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",children:l.map(r=>(0,c.jsx)(Yb,{c:r},r.slug))})]})}function Xb({slug:e}){let n=Gb(e),[t,a]=hr.useState("tsx");if(hr.useEffect(()=>a("tsx"),[e]),!n)return(0,c.jsxs)("div",{className:"mx-auto max-w-3xl px-5 py-20 sm:px-6",children:[(0,c.jsxs)("h1",{className:"text-2xl font-bold",children:["No component called \u201C",e,"\u201D"]}),(0,c.jsxs)("p",{className:"mt-2 text-sm text-[var(--muted)]",children:["It is not in the registry. ",(0,c.jsx)("a",{className:"text-[var(--primary)]",href:"#/components",children:"Back to the index"}),"."]})]});let l=We.findIndex(v=>v.slug===n.slug),r=We[(l-1+We.length)%We.length],i=We[(l+1)%We.length],o=Sb[n.slug],s=[{id:"tsx",label:"React \xB7 TypeScript"},{id:"jsx",label:"React \xB7 JavaScript"},{id:"angular",label:"Angular"}],u=t==="tsx"?o?.tsx:t==="jsx"?o?.jsx:o?.angular,d=t==="tsx"?o?.tsxFile:t==="jsx"?o?.jsxFile:o?.angularFile;return(0,c.jsxs)("div",{className:"mx-auto max-w-7xl px-5 py-10 sm:px-6",children:[(0,c.jsxs)("nav",{className:"mb-6 text-xs text-[var(--muted)]","aria-label":"Breadcrumb",children:[(0,c.jsx)("a",{href:"#/components",className:"hover:text-[var(--foreground)]",children:"Components"}),(0,c.jsx)("span",{className:"mx-2 opacity-50",children:"/"}),(0,c.jsx)("span",{className:"text-[var(--foreground)]",children:n.name})]}),(0,c.jsxs)("div",{className:"grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]",children:[(0,c.jsxs)("div",{className:"min-w-0",children:[(0,c.jsxs)("div",{className:"mb-4 flex flex-wrap items-center gap-3",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold tracking-tight sm:text-4xl",children:n.name}),(0,c.jsx)(yN,{category:n.category}),n.client?(0,c.jsx)(me,{variant:"outline",children:"'use client'"}):null]}),(0,c.jsx)("p",{className:"max-w-2xl text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.summary}),(0,c.jsx)("div",{id:"preview",className:"mt-6 scroll-mt-24",children:(0,c.jsx)(Hi,{label:`live \xB7 ${n.name}`,children:(0,c.jsx)(fr,{slug:n.slug})})}),(0,c.jsxs)("section",{id:"overview",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Overview"}),(0,c.jsx)("p",{className:"max-w-3xl text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.overview})]}),(0,c.jsxs)("section",{id:"source",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Source"}),(0,c.jsxs)("div",{className:"mb-3 flex flex-wrap items-center justify-between gap-3",children:[(0,c.jsx)(Ib,{tabs:s,active:t,onChange:v=>a(v)}),d?(0,c.jsxs)("a",{className:"text-xs text-[var(--muted)] underline decoration-dotted hover:text-[var(--foreground)]",href:`https://github.com/chaudharyvivek1/ui-farm/blob/main/${d}`,target:"_blank",rel:"noreferrer",children:[d," on GitHub \u2197"]}):null]}),u?(0,c.jsx)(mr,{code:u,filename:d,maxHeight:520}):(0,c.jsxs)(Qa,{variant:"warning",children:[(0,c.jsx)(Xa,{children:"No Angular build for this component"}),(0,c.jsxs)(Ka,{children:["The registry lists ",(0,c.jsx)("code",{children:n.angularFile})," but the file was not found in the checkout this site was built from."]})]})]}),(0,c.jsxs)("section",{id:"props",className:"mt-10 scroll-mt-24",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Props"}),(0,c.jsx)(Tb,{rows:n.props})]}),(0,c.jsxs)("section",{id:"accessibility",className:"mt-10 grid scroll-mt-24 gap-6 md:grid-cols-2",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"When to use it"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.whenToUse.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--primary)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]}),(0,c.jsxs)("div",{children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Accessibility"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.accessibility.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--success)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]})]}),n.notes&&n.notes.length?(0,c.jsxs)("section",{className:"mt-10",children:[(0,c.jsx)("h2",{className:"mb-3 text-lg font-bold",children:"Notes"}),(0,c.jsx)("ul",{className:"space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]",children:n.notes.map(v=>(0,c.jsxs)("li",{className:"flex gap-2",children:[(0,c.jsx)("span",{className:"mt-2 size-1.5 shrink-0 rounded-full bg-[var(--warning)]","aria-hidden":"true"}),(0,c.jsx)("span",{children:v})]},v))})]}):null,(0,c.jsxs)("div",{className:"mt-12 flex flex-wrap justify-between gap-4 border-t border-[var(--border)] pt-6 text-sm",children:[(0,c.jsxs)("a",{className:"text-[var(--muted)] hover:text-[var(--foreground)]",href:`#/component/${r.slug}`,children:["\u2190 ",r.name]}),(0,c.jsxs)("a",{className:"text-[var(--muted)] hover:text-[var(--foreground)]",href:`#/component/${i.slug}`,children:[i.name," \u2192"]})]})]}),(0,c.jsx)("aside",{className:"hidden lg:block",children:(0,c.jsxs)("div",{className:"sticky top-24 space-y-4 text-sm",children:[(0,c.jsxs)("div",{children:[(0,c.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"On this page"}),(0,c.jsx)("ul",{className:"space-y-1.5 text-[13px] text-[var(--muted)]",children:[["preview","Preview"],["overview","Overview"],["source","Source"],["props","Props"],["accessibility","Accessibility"]].map(([v,p])=>(0,c.jsx)("li",{children:(0,c.jsx)("button",{type:"button",onClick:()=>document.getElementById(v)?.scrollIntoView({behavior:"smooth",block:"start"}),className:"text-left hover:text-[var(--foreground)]",children:p})},v))})]}),(0,c.jsxs)("div",{className:"rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4",children:[(0,c.jsx)("p",{className:"text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"Exports"}),(0,c.jsx)("p",{className:"mt-2 font-mono text-[12px] leading-relaxed text-[var(--foreground)]",children:n.exports.join(", ")}),(0,c.jsxs)("p",{className:"mt-3 text-[12px] leading-relaxed text-[var(--muted)]",children:["Import from ",(0,c.jsxs)("code",{className:"text-[var(--foreground)]",children:["@/components/ui/",n.slug]}),"."]})]})]})})]})]})}function xN(){let e=op.dark,n=op.light,t=new Map(n.map(a=>[a.name,a.value]));return(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Token","Dark","Light","Preview"].map(a=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:a},a))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(a=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--primary)]",children:a.name}),(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--muted)]",children:a.value}),(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-mono text-xs text-[var(--muted)]",children:t.get(a.name)??"\u2014"}),(0,c.jsx)("td",{className:"px-4 py-2.5",children:(0,c.jsx)("span",{className:"inline-block size-5 rounded border border-[var(--border)]",style:{background:a.value},"aria-hidden":"true"})})]},a.name))})]})})}function wN(){let e=[["Foundation","Button, Badge, Card, Avatar, Separator"],["Forms","Input, Text Input, Number Input, Currency Input, Phone Input, Password Input, Textarea, Select, Switch, Checkbox, Label"],["Feedback","Alert, Dialog, Tooltip, Progress, Skeleton"],["Navigation","Accordion, Tabs, Dropdown Menu"],["Data","Table, Data Table"]];return(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Category","Components"].map(n=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:n},n))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:e.map(([n,t])=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:n}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:t})]},n))})]})})}var Xs=[{slug:"start",title:"Getting started",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("p",{children:"UI Farm is not a package you install. It is a set of single-file components and a documentation site: you open a component, take its source file, and add it to your own project. From that moment the code is yours \u2014 edit it, extend it, delete the parts you do not use."}),(0,c.jsx)("h3",{children:"1. Copy the token file"}),(0,c.jsxs)("p",{children:["Every component reads its colours from CSS variables. Copy ",(0,c.jsx)("code",{children:"registry/theme.css"})," (or the token block in ",(0,c.jsx)("code",{children:"app/globals.css"}),") into your app's global stylesheet once."]}),(0,c.jsx)(mr,{filename:"globals.css",code:`@import "tailwindcss";
@import "./theme.css";   /* --primary, --surface, --border, \u2026 */

@theme inline {
  --color-primary: var(--primary);
  --color-surface: var(--surface);
  --color-border: var(--border);
  /* \u2026 the rest of the tokens */
}`}),(0,c.jsx)("h3",{children:"2. Copy the component"}),(0,c.jsxs)("p",{children:["Take the React + TypeScript source from ",(0,c.jsx)("code",{children:"components/ui/<name>.tsx"}),", the generated JavaScript from ",(0,c.jsx)("code",{children:"lib/generated/js/<name>.jsx"}),", or the Angular standalone component from ",(0,c.jsx)("code",{children:"registry/angular/<name>.component.ts"}),"."]}),(0,c.jsx)("h3",{children:"3. Import it"}),(0,c.jsx)(mr,{filename:"app/page.tsx",code:`import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Page() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary">Save changes</Button>
      <Badge variant="success" dot>Live</Badge>
    </div>
  );
}`}),(0,c.jsx)("h3",{children:"Running the docs site itself"}),(0,c.jsx)(mr,{filename:"terminal",code:`npm install        # 1. docs site dependencies
npm run sync       # 2. generate the JavaScript variants from the TypeScript source
npm run dev        # 3. open http://localhost:3000`}),(0,c.jsx)("h3",{children:"What is in the box"}),(0,c.jsx)(wN,{})]})},{slug:"variants",title:"Three variants, one source",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)("p",{children:"Every component ships in three variants, shown as tabs on its documentation page:"}),(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["Variant","File","Notes"].map(e=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:e},e))})}),(0,c.jsxs)("tbody",{className:"divide-y divide-[var(--border)]",children:[(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"React + TypeScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"components/ui/<name>.tsx"}),(0,c.jsxs)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:["Source of truth. Typed props, no ",(0,c.jsx)("code",{children:"any"}),"."]})]}),(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"React + JavaScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"lib/generated/js/<name>.jsx"}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:"Generated from the TS source by esbuild, so the two cannot drift."})]}),(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:"Angular + TypeScript"}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs",children:"registry/angular/<name>.component.ts"}),(0,c.jsxs)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:["Standalone component, signals, ",(0,c.jsx)("code",{children:"input()"})," / ",(0,c.jsx)("code",{children:"model()"}),", ",(0,c.jsx)("code",{children:"ControlValueAccessor"})," for form controls."]})]})]})]})}),(0,c.jsxs)("p",{children:["The JavaScript build is a build artefact: edit the ",(0,c.jsx)("code",{children:".tsx"})," file, run ",(0,c.jsx)("code",{children:"npm run sync"}),", and the ",(0,c.jsx)("code",{children:".jsx"})," is regenerated. The Angular component is hand-written but keeps the same prop names, so the props table on each component page applies to all three."]})]})},{slug:"styling",title:"Four styling systems",group:"Guides",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("p",{children:["Styling is Tailwind utility classes that reference CSS variables (",(0,c.jsx)("code",{children:"--primary"}),","," ",(0,c.jsx)("code",{children:"--surface"}),", ",(0,c.jsx)("code",{children:"--border"}),", \u2026). That is what lets the same markup work in React and in Angular, and what makes dark and light mode switch without a re-render."]}),(0,c.jsx)("div",{className:"overflow-x-auto rounded-xl border border-[var(--border)]",children:(0,c.jsxs)("table",{className:"w-full border-collapse text-left text-sm",children:[(0,c.jsx)("thead",{children:(0,c.jsx)("tr",{className:"bg-[var(--surface-muted)]/60",children:["System","Use it with","Copy"].map(e=>(0,c.jsx)("th",{className:"px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]",children:e},e))})}),(0,c.jsx)("tbody",{className:"divide-y divide-[var(--border)]",children:[["Tailwind CSS","React, Next.js, Angular components","nothing beyond theme.css"],["Plain CSS","EJS templates, plain HTML, any server-rendered app","registry/css/ui-farm.css"],["Bootstrap 5","existing Bootstrap apps","registry/bootstrap/ui-farm-bootstrap.css"],["Material UI","React apps already on MUI","registry/mui/theme.ts"]].map(([e,n,t])=>(0,c.jsxs)("tr",{children:[(0,c.jsx)("td",{className:"whitespace-nowrap px-4 py-2.5 font-semibold",children:e}),(0,c.jsx)("td",{className:"px-4 py-2.5 text-[var(--muted-foreground)]",children:n}),(0,c.jsx)("td",{className:"px-4 py-2.5 font-mono text-xs text-[var(--primary)]",children:t})]},e))})]})}),(0,c.jsx)("p",{children:"All four read the same token names, so the colours match across a page that mixes them. Each component page in the docs site has a switch for the four systems: choose one and it lists the exact class (or MUI component) for every element of that component, with a copy button per row."}),(0,c.jsx)("h3",{children:"Server-rendered templates (EJS)"}),(0,c.jsxs)("p",{children:[(0,c.jsx)("code",{children:"registry/ejs/"})," holds ",Ae.ejs," partials for Express: layout, nav, footer, page header, breadcrumbs, button, badge, card, alert, field (text / number / currency / phone / password / select / textarea), table, pagination, menu, modal, stats and empty state. Each takes locals with defaults, so you include one partial instead of rewriting markup. They use the plain-CSS build and need no client JavaScript \u2014 the menu is a ",(0,c.jsx)("code",{children:"<details>"})," element and the modal is a native"," ",(0,c.jsx)("code",{children:"<dialog>"}),"."]})]})},{slug:"tokens",title:"Design tokens",group:"Reference",body:(0,c.jsxs)(c.Fragment,{children:[(0,c.jsxs)("p",{children:["The tokens are CSS custom properties defined in ",(0,c.jsx)("code",{children:"app/globals.css"})," and"," ",(0,c.jsx)("code",{children:"registry/theme.css"}),". Dark is the default theme; light is opt-in through"," ",(0,c.jsx)("code",{children:'[data-theme="light"]'})," on the ",(0,c.jsx)("code",{children:"<html>"})," element."]}),(0,c.jsx)(xN,{}),(0,c.jsxs)("p",{children:["The table above is generated at build time by parsing the ui-farm checkout, so it always matches the version of the tokens this site was built from (ui-farm @ ",(0,c.jsx)("code",{children:Ae.commit}),")."]})]})},{slug:"ejs",title:"EJS partials",group:"Reference",body:(0,c.jsx)(ll,{source:el.ejs})},{slug:"theming",title:"Theming (docs/THEMING.md)",group:"Repository docs",body:(0,c.jsx)(ll,{source:el.theming})},{slug:"architecture",title:"Architecture (docs/ARCHITECTURE.md)",group:"Repository docs",body:(0,c.jsx)(ll,{source:el.architecture})},{slug:"adding",title:"Adding a component (docs/ADDING-A-COMPONENT.md)",group:"Repository docs",body:(0,c.jsx)(ll,{source:el.adding})},{slug:"readme",title:"README.md",group:"Repository docs",body:(0,c.jsx)(ll,{source:el.readme})},{slug:"changelog",title:"Changelog",group:"Repository docs",body:(0,c.jsx)(ll,{source:el.changelog})}];function Kb({doc:e}){let n=Xs.find(a=>a.slug===e)??Xs[0],t=[...new Set(Xs.map(a=>a.group))];return(0,c.jsxs)("div",{className:"mx-auto grid max-w-7xl gap-10 px-5 py-10 sm:px-6 lg:grid-cols-[240px_minmax(0,1fr)]",children:[(0,c.jsx)("nav",{"aria-label":"Documentation",className:"text-sm lg:sticky lg:top-24 lg:self-start",children:t.map(a=>(0,c.jsxs)("div",{className:"mb-6",children:[(0,c.jsx)("p",{className:"mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:a}),(0,c.jsx)("ul",{className:"space-y-1",children:Xs.filter(l=>l.group===a).map(l=>{let r=l.slug===n.slug;return(0,c.jsx)("li",{children:(0,c.jsx)("a",{href:`#/docs/${l.slug}`,className:["block rounded-lg px-3 py-1.5 transition",r?"bg-[var(--primary)]/10 text-[var(--foreground)]":"text-[var(--muted)] hover:text-[var(--foreground)]"].join(" "),children:l.title})},l.slug)})})]},a))}),(0,c.jsxs)("article",{className:"min-w-0",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold tracking-tight sm:text-4xl",children:n.title}),(0,c.jsxs)("p",{className:"mt-2 text-xs text-[var(--muted)]",children:["ui-farm @ ",(0,c.jsx)("code",{children:Ae.commit})," \xB7 built ",Ae.builtAt.slice(0,10)]}),(0,c.jsx)("div",{className:"mt-8 space-y-5 text-[15px] leading-relaxed text-[var(--muted-foreground)]",children:n.body})]})]})}function Fb(){return(0,c.jsxs)("div",{className:"mx-auto max-w-3xl px-5 py-24 text-center sm:px-6",children:[(0,c.jsx)("h1",{className:"text-3xl font-bold",children:"Page not found"}),(0,c.jsxs)("p",{className:"mt-3 text-sm text-[var(--muted)]",children:[(0,c.jsx)("a",{className:"text-[var(--primary)]",href:"#/",children:"Back to the start"}),"."]})]})}var E=C(R(),1);function Jb(){let e=window.location.hash.replace(/^#\/?/,"").replace(/\/$/,"");if(!e)return{name:"home"};let[n,t]=e.split("/");return n==="components"?{name:"components"}:n==="component"&&t?{name:"component",slug:decodeURIComponent(t)}:n==="docs"?{name:"docs",doc:t||void 0}:{name:"notfound"}}function NN(e){switch(e.name){case"components":return"Components \xB7 UI Farm";case"component":{let n=We.find(t=>t.slug===e.slug);return n?`${n.name} \xB7 UI Farm`:"Not found \xB7 UI Farm"}case"docs":return"Docs \xB7 UI Farm";case"notfound":return"Not found \xB7 UI Farm";default:return"UI Farm \u2014 components you own for React, Next.js and Angular"}}var $b=[{label:"Components",href:"#/components",match:["components","component"]},{label:"Docs",href:"#/docs",match:["docs"]},{label:"Styling",href:"#/docs/styling",match:[]},{label:"Theming",href:"#/docs/theming",match:[]}];function TN({route:e}){let{theme:n,toggle:t}=qb(),[a,l]=rl.useState(!1);return rl.useEffect(()=>l(!1),[e]),(0,E.jsxs)("header",{className:"sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-lg",children:[(0,E.jsxs)("div",{className:"mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6",children:[(0,E.jsxs)("a",{href:"#/",className:"flex items-center gap-2.5",children:[(0,E.jsx)("span",{className:"grid size-8 place-items-center rounded-lg bg-[var(--primary)] text-[13px] font-bold text-white shadow-md shadow-[var(--primary)]/30",children:"V"}),(0,E.jsx)("span",{className:"text-base font-bold tracking-tight",children:"UI Farm"}),(0,E.jsx)("span",{className:"hidden rounded-full border border-[var(--border)] px-2 py-0.5 text-[11px] font-medium text-[var(--muted)] sm:inline",children:"v0.1"})]}),(0,E.jsxs)("nav",{className:"hidden items-center gap-6 text-sm md:flex",children:[$b.map(r=>{let i=r.match.includes(e.name);return(0,E.jsx)("a",{href:r.href,className:i?"font-medium text-[var(--foreground)]":"text-[var(--muted)] hover:text-[var(--foreground)]",children:r.label},r.label)}),(0,E.jsx)("a",{href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",className:"text-[var(--muted)] hover:text-[var(--foreground)]",children:"GitHub \u2197"})]}),(0,E.jsxs)("div",{className:"flex items-center gap-2",children:[(0,E.jsx)("button",{type:"button",onClick:t,"aria-label":`Switch to ${n==="dark"?"light":"dark"} mode`,title:`Switch to ${n==="dark"?"light":"dark"} mode`,className:"grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] transition hover:-translate-y-0.5 hover:border-[var(--primary)]/40",children:(0,E.jsx)("span",{"aria-hidden":"true",className:"text-sm",children:n==="dark"?"\u2600":"\u25D0"})}),(0,E.jsx)("button",{type:"button",onClick:()=>l(r=>!r),"aria-expanded":a,"aria-label":"Menu",className:"grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)] md:hidden",children:(0,E.jsx)("span",{"aria-hidden":"true",children:a?"\xD7":"\u2630"})})]})]}),a?(0,E.jsx)("nav",{className:"border-t border-[var(--border)] px-5 py-3 md:hidden",children:(0,E.jsxs)("ul",{className:"space-y-1 text-sm",children:[$b.map(r=>(0,E.jsx)("li",{children:(0,E.jsx)("a",{className:"block rounded-lg px-2 py-2 text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]",href:r.href,children:r.label})},r.label)),(0,E.jsx)("li",{children:(0,E.jsx)("a",{className:"block rounded-lg px-2 py-2 text-[var(--muted)]",href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",children:"GitHub \u2197"})})]})}):null]})}function SN(){return(0,E.jsxs)("footer",{className:"mt-16 border-t border-[var(--border)] bg-[var(--surface)]/40",children:[(0,E.jsxs)("div",{className:"mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-6 md:grid-cols-3",children:[(0,E.jsxs)("div",{children:[(0,E.jsxs)("div",{className:"flex items-center gap-2.5",children:[(0,E.jsx)("span",{className:"grid size-7 place-items-center rounded-lg bg-[var(--primary)] text-[12px] font-bold text-white",children:"V"}),(0,E.jsx)("span",{className:"font-bold tracking-tight",children:"UI Farm"})]}),(0,E.jsxs)("p",{className:"mt-3 max-w-xs text-[13px] leading-relaxed text-[var(--muted)]",children:["Components you own: ",Ae.components," components, ",Ae.files.total," source files, 0 dependencies \u2014 for React, Next.js and Angular."]})]}),(0,E.jsxs)("div",{children:[(0,E.jsx)("p",{className:"mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"Explore"}),(0,E.jsxs)("ul",{className:"space-y-1.5 text-[13px] text-[var(--muted)]",children:[(0,E.jsx)("li",{children:(0,E.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/components",children:"All components"})}),(0,E.jsx)("li",{children:(0,E.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/start",children:"Getting started"})}),(0,E.jsx)("li",{children:(0,E.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/tokens",children:"Design tokens"})}),(0,E.jsx)("li",{children:(0,E.jsx)("a",{className:"hover:text-[var(--foreground)]",href:"#/docs/architecture",children:"Architecture"})})]})]}),(0,E.jsxs)("div",{children:[(0,E.jsx)("p",{className:"mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--muted)]",children:"This site"}),(0,E.jsxs)("p",{className:"text-[13px] leading-relaxed text-[var(--muted)]",children:["Built from"," ",(0,E.jsx)("a",{className:"text-[var(--primary)]",href:"https://github.com/chaudharyvivek1/ui-farm",target:"_blank",rel:"noreferrer",children:"this repository"})," ","at ",(0,E.jsx)("code",{className:"text-[var(--foreground)]",children:Ae.commit}),". The components, the live demos and the docs on this site are read from the checkout at build time \u2014 nothing here is a copy."]})]})]}),(0,E.jsxs)("div",{className:"border-t border-[var(--border)] px-5 py-5 text-center text-[12px] text-[var(--muted)] sm:px-6",children:["MIT licensed \xB7 built ",Ae.builtAt.slice(0,10)]})]})}function CN(){let[e,n]=rl.useState(Jb);rl.useEffect(()=>{let a=()=>{n(Jb()),window.scrollTo(0,0)};return window.addEventListener("hashchange",a),()=>window.removeEventListener("hashchange",a)},[]),rl.useEffect(()=>{document.title=NN(e)},[e]);let t;switch(e.name){case"components":t=(0,E.jsx)(Qb,{});break;case"component":t=(0,E.jsx)(Xb,{slug:e.slug});break;case"docs":t=(0,E.jsx)(Kb,{doc:e.doc});break;case"notfound":t=(0,E.jsx)(Fb,{});break;default:t=(0,E.jsx)(Zb,{})}return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(TN,{route:e}),(0,E.jsx)("main",{children:t}),(0,E.jsx)(SN,{})]})}(0,Pb.createRoot)(document.getElementById("root")).render((0,E.jsx)(CN,{}));
