(()=>{var cw=Object.create;var fx=Object.defineProperty;var uw=Object.getOwnPropertyDescriptor;var fw=Object.getOwnPropertyNames;var hw=Object.getPrototypeOf,dw=Object.prototype.hasOwnProperty;var Yt=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var pw=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of fw(e))!dw.call(t,r)&&r!==n&&fx(t,r,{get:()=>e[r],enumerable:!(i=uw(e,r))||i.enumerable});return t};var W=(t,e,n)=>(n=t!=null?cw(hw(t)):{},pw(e||!t||!t.__esModule?fx(n,"default",{value:t,enumerable:!0}):n,t));var Tx=Yt(ne=>{"use strict";var Pp=Symbol.for("react.transitional.element"),mw=Symbol.for("react.portal"),gw=Symbol.for("react.fragment"),yw=Symbol.for("react.strict_mode"),vw=Symbol.for("react.profiler"),xw=Symbol.for("react.consumer"),_w=Symbol.for("react.context"),Sw=Symbol.for("react.forward_ref"),bw=Symbol.for("react.suspense"),Mw=Symbol.for("react.memo"),gx=Symbol.for("react.lazy"),Tw=Symbol.for("react.activity"),Ew=Symbol.for("react.view_transition"),hx=Symbol.iterator;function Aw(t){return t===null||typeof t!="object"?null:(t=hx&&t[hx]||t["@@iterator"],typeof t=="function"?t:null)}var yx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vx=Object.assign,xx={};function za(t,e,n){this.props=t,this.context=e,this.refs=xx,this.updater=n||yx}za.prototype.isReactComponent={};za.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};za.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function _x(){}_x.prototype=za.prototype;function Op(t,e,n){this.props=t,this.context=e,this.refs=xx,this.updater=n||yx}var Lp=Op.prototype=new _x;Lp.constructor=Op;vx(Lp,za.prototype);Lp.isPureReactComponent=!0;var dx=Array.isArray;function Dp(){}var Ve={H:null,A:null,T:null,S:null},Sx=Object.prototype.hasOwnProperty;function Ip(t,e,n){var i=n.ref;return{$$typeof:Pp,type:t,key:e,ref:i!==void 0?i:null,props:n}}function ww(t,e){return Ip(t.type,e,t.props)}function Up(t){return typeof t=="object"&&t!==null&&t.$$typeof===Pp}function Cw(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var px=/\/+/g;function Np(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Cw(""+t.key):e.toString(36)}function Rw(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Dp,Dp):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ba(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"bigint":case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Pp:case mw:a=!0;break;case gx:return a=t._init,Ba(a(t._payload),e,n,i,r)}}if(a)return r=r(t),a=i===""?"."+Np(t,0):i,dx(r)?(n="",a!=null&&(n=a.replace(px,"$&/")+"/"),Ba(r,e,n,"",function(c){return c})):r!=null&&(Up(r)&&(r=ww(r,n+(r.key==null||t&&t.key===r.key?"":(""+r.key).replace(px,"$&/")+"/")+a)),e.push(r)),1;a=0;var o=i===""?".":i+":";if(dx(t))for(var l=0;l<t.length;l++)i=t[l],s=o+Np(i,l),a+=Ba(i,e,n,s,r);else if(l=Aw(t),typeof l=="function")for(t=l.call(t),l=0;!(i=t.next()).done;)i=i.value,s=o+Np(i,l++),a+=Ba(i,e,n,s,r);else if(s==="object"){if(typeof t.then=="function")return Ba(Rw(t),e,n,i,r);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return a}function Iu(t,e,n){if(t==null)return t;var i=[],r=0;return Ba(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Nw(t){if(t._status===-1){var e=t._result,n=e();n.then(function(i){(t._status===0||t._status===-1)&&(t._status=1,t._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(t._status===0||t._status===-1)&&(t._status=2,t._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),t._status===-1&&(t._status=0,t._result=n)}if(t._status===1)return t._result.default;throw t._result}var mx=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function bx(t){var e=Ve.T,n={};n.types=e!==null?e.types:null,Ve.T=n;try{var i=t(),r=Ve.S;r!==null&&r(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Dp,mx)}catch(s){mx(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),Ve.T=e}}function Mx(t){var e=Ve.T;if(e!==null){var n=e.types;n===null?e.types=[t]:n.indexOf(t)===-1&&n.push(t)}else bx(Mx.bind(null,t))}var Dw={map:Iu,forEach:function(t,e,n){Iu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Iu(t,function(){e++}),e},toArray:function(t){return Iu(t,function(e){return e})||[]},only:function(t){if(!Up(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ne.Activity=Tw;ne.Children=Dw;ne.Component=za;ne.Fragment=gw;ne.Profiler=vw;ne.PureComponent=Op;ne.StrictMode=yw;ne.Suspense=bw;ne.ViewTransition=Ew;ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ve;ne.__COMPILER_RUNTIME={__proto__:null,c:function(t){return Ve.H.useMemoCache(t)}};ne.addTransitionType=Mx;ne.cache=function(t){return function(){return t.apply(null,arguments)}};ne.cacheSignal=function(){return null};ne.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var i=vx({},t.props),r=t.key;if(e!=null)for(s in e.key!==void 0&&(r=""+e.key),e)!Sx.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var a=Array(s),o=0;o<s;o++)a[o]=arguments[o+2];i.children=a}return Ip(t.type,r,i)};ne.createContext=function(t){return t={$$typeof:_w,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:xw,_context:t},t};ne.createElement=function(t,e,n){var i,r={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)Sx.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),l=0;l<a;l++)o[l]=arguments[l+2];r.children=o}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return Ip(t,s,r)};ne.createRef=function(){return{current:null}};ne.forwardRef=function(t){return{$$typeof:Sw,render:t}};ne.isValidElement=Up;ne.lazy=function(t){return{$$typeof:gx,_payload:{_status:-1,_result:t},_init:Nw}};ne.memo=function(t,e){return{$$typeof:Mw,type:t,compare:e===void 0?null:e}};ne.startTransition=bx;ne.unstable_useCacheRefresh=function(){return Ve.H.useCacheRefresh()};ne.use=function(t){return Ve.H.use(t)};ne.useActionState=function(t,e,n){return Ve.H.useActionState(t,e,n)};ne.useCallback=function(t,e){return Ve.H.useCallback(t,e)};ne.useContext=function(t){return Ve.H.useContext(t)};ne.useDebugValue=function(){};ne.useDeferredValue=function(t,e){return Ve.H.useDeferredValue(t,e)};ne.useEffect=function(t,e){return Ve.H.useEffect(t,e)};ne.useEffectEvent=function(t){return Ve.H.useEffectEvent(t)};ne.useId=function(){return Ve.H.useId()};ne.useImperativeHandle=function(t,e,n){return Ve.H.useImperativeHandle(t,e,n)};ne.useInsertionEffect=function(t,e){return Ve.H.useInsertionEffect(t,e)};ne.useLayoutEffect=function(t,e){return Ve.H.useLayoutEffect(t,e)};ne.useMemo=function(t,e){return Ve.H.useMemo(t,e)};ne.useOptimistic=function(t,e){return Ve.H.useOptimistic(t,e)};ne.useReducer=function(t,e,n){return Ve.H.useReducer(t,e,n)};ne.useRef=function(t){return Ve.H.useRef(t)};ne.useState=function(t){return Ve.H.useState(t)};ne.useSyncExternalStore=function(t,e,n){return Ve.H.useSyncExternalStore(t,e,n)};ne.useTransition=function(){return Ve.H.useTransition()};ne.version="19.3.1"});var se=Yt((IU,Ex)=>{"use strict";Ex.exports=Tx()});var Ix=Yt(qe=>{"use strict";function Vp(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<Uu(r,e))t[i]=e,t[n]=r,n=i;else break e}}function Ti(t){return t.length===0?null:t[0]}function zu(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var a=2*(i+1)-1,o=t[a],l=a+1,c=t[l];if(0>Uu(o,n))l<r&&0>Uu(c,o)?(t[i]=c,t[l]=n,i=l):(t[i]=o,t[a]=n,i=a);else if(l<r&&0>Uu(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function Uu(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}qe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Ax=performance,qe.unstable_now=function(){return Ax.now()}):(Bp=Date,wx=Bp.now(),qe.unstable_now=function(){return Bp.now()-wx});var Ax,Bp,wx,Ji=[],Or=[],Pw=1,Fn=null,Vt=3,Gp=!1,Ll=!1,Il=!1,Hp=!1,Nx=typeof setTimeout=="function"?setTimeout:null,Dx=typeof clearTimeout=="function"?clearTimeout:null,Cx=typeof setImmediate<"u"?setImmediate:null;function Bu(t){for(var e=Ti(Or);e!==null;){if(e.callback===null)zu(Or);else if(e.startTime<=t)zu(Or),e.sortIndex=e.expirationTime,Vp(Ji,e);else break;e=Ti(Or)}}function kp(t){if(Il=!1,Bu(t),!Ll)if(Ti(Ji)!==null)Ll=!0,Va||(Va=!0,Fa());else{var e=Ti(Or);e!==null&&Wp(kp,e.startTime-t)}}var Va=!1,Ul=-1,Px=5,Ox=-1;function Lx(){return Hp?!0:!(qe.unstable_now()-Ox<Px)}function zp(){if(Hp=!1,Va){var t=qe.unstable_now();Ox=t;var e=!0;try{e:{Ll=!1,Il&&(Il=!1,Dx(Ul),Ul=-1),Gp=!0;var n=Vt;try{t:{for(Bu(t),Fn=Ti(Ji);Fn!==null&&!(Fn.expirationTime>t&&Lx());){var i=Fn.callback;if(typeof i=="function"){Fn.callback=null,Vt=Fn.priorityLevel;var r=i(Fn.expirationTime<=t);if(t=qe.unstable_now(),typeof r=="function"){Fn.callback=r,Bu(t),e=!0;break t}Fn===Ti(Ji)&&zu(Ji),Bu(t)}else zu(Ji);Fn=Ti(Ji)}if(Fn!==null)e=!0;else{var s=Ti(Or);s!==null&&Wp(kp,s.startTime-t),e=!1}}break e}finally{Fn=null,Vt=n,Gp=!1}e=void 0}}finally{e?Fa():Va=!1}}}var Fa;typeof Cx=="function"?Fa=function(){Cx(zp)}:typeof MessageChannel<"u"?(Fp=new MessageChannel,Rx=Fp.port2,Fp.port1.onmessage=zp,Fa=function(){Rx.postMessage(null)}):Fa=function(){Nx(zp,0)};var Fp,Rx;function Wp(t,e){Ul=Nx(function(){t(qe.unstable_now())},e)}qe.unstable_IdlePriority=5;qe.unstable_ImmediatePriority=1;qe.unstable_LowPriority=4;qe.unstable_NormalPriority=3;qe.unstable_Profiling=null;qe.unstable_UserBlockingPriority=2;qe.unstable_cancelCallback=function(t){t.callback=null};qe.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Px=0<t?Math.floor(1e3/t):5};qe.unstable_getCurrentPriorityLevel=function(){return Vt};qe.unstable_next=function(t){switch(Vt){case 1:case 2:case 3:var e=3;break;default:e=Vt}var n=Vt;Vt=e;try{return t()}finally{Vt=n}};qe.unstable_requestPaint=function(){Hp=!0};qe.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=Vt;Vt=t;try{return e()}finally{Vt=n}};qe.unstable_scheduleCallback=function(t,e,n){var i=qe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:Pw++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,Vp(Or,t),Ti(Ji)===null&&t===Ti(Or)&&(Il?(Dx(Ul),Ul=-1):Il=!0,Wp(kp,n-i))):(t.sortIndex=r,Vp(Ji,t),Ll||Gp||(Ll=!0,Va||(Va=!0,Fa()))),t};qe.unstable_shouldYield=Lx;qe.unstable_wrapCallback=function(t){var e=Vt;return function(){var n=Vt;Vt=e;try{return t.apply(this,arguments)}finally{Vt=n}}}});var Bx=Yt((BU,Ux)=>{"use strict";Ux.exports=Ix()});var Vx=Yt(Gt=>{"use strict";var Ow=se();function Fx(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Lr(){}var Zt={d:{f:Lr,r:function(){throw Error(Fx(522))},D:Lr,C:Lr,L:Lr,m:Lr,X:Lr,S:Lr,M:Lr},p:0,findDOMNode:null},Lw=Symbol.for("react.portal"),Iw=Symbol.for("react.recoverable"),zx=Symbol.for("react.optimistic_key");function Uw(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Lw,key:i==null?null:i===zx?zx:""+i,children:t,containerInfo:e,implementation:n}}var Bl=Ow.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Fu(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Zt;Gt.browser=function(t){return{$$typeof:Iw,_reason:t}};Gt.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Fx(299));return Uw(t,e,null,n)};Gt.flushSync=function(t){var e=Bl.T,n=Zt.p;try{if(Bl.T=null,Zt.p=2,t)return t()}finally{Bl.T=e,Zt.p=n,Zt.d.f()}};Gt.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Zt.d.C(t,e))};Gt.prefetchDNS=function(t){typeof t=="string"&&Zt.d.D(t)};Gt.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var n=e.as,i=Fu(n,e.crossOrigin),r=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Zt.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:r,fetchPriority:s}):n==="script"&&Zt.d.X(t,{crossOrigin:i,integrity:r,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Gt.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Fu(e.as,e.crossOrigin);Zt.d.M(t,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Zt.d.M(t)};Gt.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,i=Fu(n,e.crossOrigin);Zt.d.L(t,n,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Gt.preloadModule=function(t,e){if(typeof t=="string")if(e){var n=Fu(e.as,e.crossOrigin);Zt.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Zt.d.m(t)};Gt.requestFormReset=function(t){Zt.d.r(t)};Gt.unstable_batchedUpdates=function(t,e){return t(e)};Gt.useFormState=function(t,e,n){return Bl.H.useFormState(t,e,n)};Gt.useFormStatus=function(){return Bl.H.useHostTransitionStatus()};Gt.version="19.3.1"});var kx=Yt((FU,Hx)=>{"use strict";function Gx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gx)}catch(t){console.error(t)}}Gx(),Hx.exports=Vx()});var R1=Yt(Sh=>{"use strict";var xt=Bx(),CS=se(),Bw=kx();function O(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function RS(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Tc(t){for(var e=t,n=e;n&&!n.alternate;)e=n,(e.flags&4098)!==0&&(t=e.return),n=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function NS(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function DS(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Wx(t){if(Tc(t)!==t)throw Error(O(188))}function zw(t){var e=t.alternate;if(!e){if(e=Tc(t),e===null)throw Error(O(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Wx(r),t;if(s===i)return Wx(r),e;s=s.sibling}throw Error(O(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(O(189))}}if(n.alternate!==i)throw Error(O(190))}if(n.tag!==3)throw Error(O(188));return n.stateNode.current===n?t:e}function PS(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=PS(t),e!==null)return e;t=t.sibling}return null}function pn(t,e,n,i,r,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&n(t,i,r,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&pn(t.child,e,n,i,r,s))return!0;t=t.sibling}return!1}function sa(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function Xx(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function OS(t){var e=[null,null],n=sa(t);return n===null||LS(e,t,n.child,{foundSelf:!1}),e}function LS(t,e,n,i){for(;n!==null;){if(n===e)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return t[1]=n,!0;t[0]=n}else if((n.tag!==22||n.memoizedState===null)&&LS(t,e,n.child,i))return!0;n=n.sibling}return!1}function vt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(O(559))}}var Ya=null,bm=null;function Fw(t,e,n){return t===n?!0:t===e?(Ya=t,!0):!1}function Vw(t,e,n){return t===n?(bm=t,!1):t===e?(bm!==null&&(Ya=t),!0):!1}function qx(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Mm(t,e,n){for(var i=0,r=t;r;r=n(r))i++;r=0;for(var s=e;s;s=n(s))r++;for(;0<i-r;)t=n(t),i--;for(;0<r-i;)e=n(e),r--;for(;i--;){if(t===e||e!==null&&t===e.alternate)return t;t=n(t),e=n(e)}return null}var Be=Object.assign,Gw=Symbol.for("react.element"),Vu=Symbol.for("react.transitional.element"),Wl=Symbol.for("react.portal"),Za=Symbol.for("react.fragment"),IS=Symbol.for("react.strict_mode"),Tm=Symbol.for("react.profiler"),US=Symbol.for("react.consumer"),Ni=Symbol.for("react.context"),Og=Symbol.for("react.forward_ref"),Em=Symbol.for("react.suspense"),Am=Symbol.for("react.suspense_list"),Lg=Symbol.for("react.memo"),zr=Symbol.for("react.lazy"),wm=Symbol.for("react.activity"),Hw=Symbol.for("react.legacy_hidden"),kw=Symbol.for("react.memo_cache_sentinel"),Cm=Symbol.for("react.view_transition"),Ww=Symbol.for("react.recoverable"),Yx=Symbol.iterator;function zl(t){return t===null||typeof t!="object"?null:(t=Yx&&t[Yx]||t["@@iterator"],typeof t=="function"?t:null)}var Xw=Symbol.for("react.client.reference");function Rm(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Xw?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Za:return"Fragment";case Tm:return"Profiler";case IS:return"StrictMode";case Em:return"Suspense";case Am:return"SuspenseList";case wm:return"Activity";case Cm:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Wl:return"Portal";case Ni:return t.displayName||"Context";case US:return(t._context.displayName||"Context")+".Consumer";case Og:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Lg:return e=t.displayName||null,e!==null?e:Rm(t.type)||"Memo";case zr:e=t._payload,t=t._init;try{return Rm(t(e))}catch{}}return null}var Xl=Array.isArray,$=CS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be=Bw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,qs={pending:!1,data:null,method:null,action:null},Nm=[],ja=-1;function Bi(t){return{current:t}}function Dt(t){0>ja||(t.current=Nm[ja],Nm[ja]=null,ja--)}function ke(t,e){ja++,Nm[ja]=t.current,t.current=e}var Li=Bi(null),lc=Bi(null),Yr=Bi(null),wf=Bi(null);function Cf(t,e){switch(ke(Yr,e),ke(lc,t),ke(Li,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?oS(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=oS(e),t=r1(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Dt(Li),ke(Li,t)}function go(){Dt(Li),Dt(lc),Dt(Yr)}function Dm(t){var e=t.memoizedState;e!==null&&(Ao._currentValue=e.memoizedState,ke(wf,t)),e=Li.current;var n=r1(e,t.type);e!==n&&(ke(lc,t),ke(Li,n))}function Rf(t){lc.current===t&&(Dt(Li),Dt(lc)),wf.current===t&&(Dt(wf),Ao._currentValue=qs)}var Xp,Zx;function Ur(t){if(Xp===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Xp=e&&e[1]||"",Zx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xp+t+Zx}var qp=!1;function Yp(t,e){if(!t||qp)return"";qp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(p){var h=p}Reflect.construct(t,[],d)}else{try{d.call()}catch(p){h=p}d=!1;try{var f=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new t}finally{d&&(f!==void 0?Object.defineProperty(t.prototype,"props",f):delete t.prototype.props)}}}else{try{throw Error()}catch(p){h=p}(d=t())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(p){if(p&&h&&typeof p.stack=="string")return[p.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),a=s[0],o=s[1];if(a&&o){var l=a.split(`
`),c=o.split(`
`);for(r=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;r<c.length&&!c[r].includes("DetermineComponentFrameRoot");)r++;if(i===l.length||r===c.length)for(i=l.length-1,r=c.length-1;1<=i&&0<=r&&l[i]!==c[r];)r--;for(;1<=i&&0<=r;i--,r--)if(l[i]!==c[r]){if(i!==1||r!==1)do if(i--,r--,0>r||l[i]!==c[r]){var u=`
`+l[i].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=i&&0<=r);break}}}finally{qp=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Ur(n):""}function qw(t,e){switch(t.tag){case 26:case 27:case 5:return Ur(t.type);case 16:return Ur("Lazy");case 13:return t.child!==e&&e!==null?Ur("Suspense Fallback"):Ur("Suspense");case 19:return Ur("SuspenseList");case 0:case 15:return Yp(t.type,!1);case 11:return Yp(t.type.render,!1);case 1:return Yp(t.type,!0);case 31:return Ur("Activity");case 30:return Ur("ViewTransition");default:return""}}function jx(t){try{var e="",n=null;do e+=qw(t,n),n=t,t=t.return;while(t);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Pm=Object.prototype.hasOwnProperty,Ig=xt.unstable_scheduleCallback,Zp=xt.unstable_cancelCallback,Yw=xt.unstable_shouldYield,Zw=xt.unstable_requestPaint,An=xt.unstable_now,jw=xt.unstable_getCurrentPriorityLevel,BS=xt.unstable_ImmediatePriority,zS=xt.unstable_UserBlockingPriority,Nf=xt.unstable_NormalPriority,Kw=xt.unstable_LowPriority,FS=xt.unstable_IdlePriority,$w=xt.log,Jw=xt.unstable_setDisableYieldValue,Ec=null,wn=null;function Gr(t){if(typeof $w=="function"&&Jw(t),wn&&typeof wn.setStrictMode=="function")try{wn.setStrictMode(Ec,t)}catch{}}var Cn=Math.clz32?Math.clz32:tC,Qw=Math.log,eC=Math.LN2;function tC(t){return t>>>=0,t===0?32:31-(Qw(t)/eC|0)|0}var Gu=256,Hu=262144,ku=4194304;function Gs(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function nh(t,e,n){var i=t.pendingLanes;if(i===0)return 0;var r=0,s=t.suspendedLanes,a=t.pingedLanes;t=t.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?r=Gs(i):(a&=o,a!==0?r=Gs(a):n||(n=o&~t,n!==0&&(r=Gs(n))))):(o=i&~s,o!==0?r=Gs(o):a!==0?r=Gs(a):n||(n=i&~t,n!==0&&(r=Gs(n)))),r===0?0:e!==0&&e!==r&&(e&s)===0&&(s=r&-r,n=e&-e,s>=n||s===32&&(n&4194048)!==0)?e:r}function Ac(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function VS(t,e){(e&8)!==0&&(e|=e&32);var n=t.entangledLanes;if(n!==0)for(t=t.entanglements,n&=e;0<n;){var i=31-Cn(n),r=1<<i;e|=t[i],n&=~r}return e}function nC(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function GS(){var t=ku;return ku<<=1,(ku&62914560)===0&&(ku=4194304),t}function jp(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function wc(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function iC(t,e,n,i,r,s){var a=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,c=t.hiddenUpdates;for(n=a&~n;0<n;){var u=31-Cn(n),d=1<<u;o[u]=0,l[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var f=h[u];f!==null&&(f.lane&=-536870913)}n&=~d}i!==0&&HS(t,i,0),s!==0&&r===0&&t.tag!==0&&(t.suspendedLanes|=s&~(a&~e))}function HS(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Cn(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&261930}function kS(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Cn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}function WS(t,e){var n=e&-e;return n=(n&42)!==0?1:Ug(n),(n&(t.suspendedLanes|e))!==0?0:n}function Ug(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Bg(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function XS(){var t=be.p;return t!==0?t:(t=window.event,t===void 0?32:A1(t.type))}function Kx(t,e){var n=be.p;try{return be.p=t,e()}finally{be.p=n}}var fr=Math.random().toString(36).slice(2),Rt="__reactFiber$"+fr,mn="__reactProps$"+fr,Ro="__reactContainer$"+fr,$x="__reactEvents$"+fr,rC="__reactListeners$"+fr,sC="__reactHandles$"+fr,Jx="__reactResources$"+fr,Cc="__reactMarker$"+fr,Df="__reactLoad$"+fr;function ih(t){delete t[Rt],delete t[mn],delete t[rC],delete t[sC]}function Ws(t){var e;if(e=t[Rt])return e;for(var n=t.parentNode;n;){if(e=n[Ro]||n[Rt]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=mS(t);t!==null;){if(n=t[Rt])return n;t=mS(t)}return e}t=n,n=t.parentNode}return null}function No(t){if(t=t[Rt]||t[Ro]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ql(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(O(33))}function so(t){var e=t[Jx];return e||(e=t[Jx]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Mt(t){t[Cc]=!0}function qS(t){t[Df]=void 0}var YS=new Set,ZS={};function aa(t,e){yo(t,e),yo(t+"Capture",e)}function yo(t,e){for(ZS[t]=e,t=0;t<e.length;t++)YS.add(e[t])}var aC=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Qx={},e_={};function oC(t){return Pm.call(e_,t)?!0:Pm.call(Qx,t)?!1:aC.test(t)?e_[t]=!0:(Qx[t]=!0,!1)}var xe=!1;function t_(){var t=xe;return xe=!1,t}function lf(t,e,n){if(oC(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,n)}}function Wu(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,n)}}function Qi(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,i)}}function bn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jS(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function lC(t,e,n){var i=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var r=i.get,s=i.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){n=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(a){n=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Om(t){if(!t._valueTracker){var e=jS(t)?"checked":"value";t._valueTracker=lC(t,e,""+t[e])}}function KS(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=jS(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}var cC=/[\n"\\]/g;function Wn(t){return t.replace(cC,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Lm(t,e,n,i,r,s,a,o){t.name="",a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"?t.type=a:t.removeAttribute("type"),e!=null?a==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+bn(e)):t.value!==""+bn(e)&&(t.value=""+bn(e)):a!=="submit"&&a!=="reset"||t.removeAttribute("value"),e!=null?a==="number"&&t.value==e?Kp(t,bn(t.value)):Kp(t,bn(e)):n!=null?Kp(t,bn(n)):i!=null&&t.removeAttribute("value"),r==null&&s!=null&&(t.defaultChecked=!!s),r!=null&&(t.checked=r&&typeof r!="function"&&typeof r!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+bn(o):t.removeAttribute("name")}function $S(t,e,n,i,r,s,a,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Om(t);return}n=n!=null?""+bn(n):"",e=e!=null?""+bn(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(t.name=a),Om(t)}function Kp(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function ao(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+bn(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function JS(t,e,n){if(e!=null&&(e=""+bn(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+bn(n):""}function QS(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(O(92));if(Xl(i)){if(1<i.length)throw Error(O(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=bn(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i),Om(t)}function vo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var uC=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function n_(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||uC.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function eb(t,e,n){if(e!=null&&typeof e!="object")throw Error(O(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="",xe=!0);for(var r in e)i=e[r],e.hasOwnProperty(r)&&n[r]!==i&&(n_(t,r,i),xe=!0)}else for(var s in e)e.hasOwnProperty(s)&&n_(t,s,e[s])}function zg(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),hC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cf(t){return hC.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Di(){}var Im=null;function Fg(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ka=null,oo=null;function i_(t){var e=No(t);if(e&&(t=e.stateNode)){var n=t[mn]||null;e:switch(t=e.stateNode,e.type){case"input":if(Lm(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Wn(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=i[mn]||null;if(!r)throw Error(O(90));Lm(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&KS(i)}break e;case"textarea":JS(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&ao(t,!!n.multiple,e,!1)}}}var $p=!1;function tb(t,e,n){if($p)return t(e,n);$p=!0;try{var i=t(e);return i}finally{if($p=!1,(Ka!==null||oo!==null)&&(yh(),Ka&&(e=Ka,t=oo,oo=Ka=null,i_(e),t)))for(e=0;e<t.length;e++)i_(t[e])}}function cc(t,e){var n=t.stateNode;if(n===null)return null;var i=n[mn]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(O(231,e,typeof n));return n}var sr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Um=!1;if(sr)try{Ga={},Object.defineProperty(Ga,"passive",{get:function(){Um=!0}}),window.addEventListener("test",Ga,Ga),window.removeEventListener("test",Ga,Ga)}catch{Um=!1}var Ga,Hr=null,Vg=null,uf=null;function nb(){if(uf)return uf;var t,e=Vg,n=e.length,i,r="value"in Hr?Hr.value:Hr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return uf=r.slice(t,1<i?1-i:void 0)}function ff(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Xu(){return!0}function r_(){return!1}function Jt(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xu:r_,this.isPropagationStopped=r_,this}return Be(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Xu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Xu)},persist:function(){},isPersistent:Xu}),e}var ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rh=Jt(ls),Rc=Be({},ls,{view:0,detail:0}),dC=Jt(Rc),Jp,Qp,Fl,sh=Be({},Rc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gg,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Fl&&(Fl&&t.type==="mousemove"?(Jp=t.screenX-Fl.screenX,Qp=t.screenY-Fl.screenY):Qp=Jp=0,Fl=t),Jp)},movementY:function(t){return"movementY"in t?t.movementY:Qp}}),s_=Jt(sh),pC=Be({},sh,{dataTransfer:0}),mC=Jt(pC),gC=Be({},Rc,{relatedTarget:0}),em=Jt(gC),yC=Be({},ls,{animationName:0,elapsedTime:0,pseudoElement:0}),vC=Jt(yC),xC=Be({},ls,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_C=Jt(xC),SC=Be({},ls,{data:0}),a_=Jt(SC),bC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},MC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},TC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function EC(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=TC[t])?!!e[t]:!1}function Gg(){return EC}var AC=Be({},Rc,{key:function(t){if(t.key){var e=bC[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ff(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?MC[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gg,charCode:function(t){return t.type==="keypress"?ff(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ff(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),wC=Jt(AC),CC=Be({},sh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),o_=Jt(CC),RC=Be({},ls,{submitter:0}),NC=Jt(RC),DC=Be({},Rc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gg}),PC=Jt(DC),OC=Be({},ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),LC=Jt(OC),IC=Be({},sh,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),UC=Jt(IC),BC=Be({},ls,{newState:0,oldState:0,source:0}),zC=Jt(BC),FC=[9,13,27,32],Hg=sr&&"CompositionEvent"in window,jl=null;sr&&"documentMode"in document&&(jl=document.documentMode);var VC=sr&&"TextEvent"in window&&!jl,ib=sr&&(!Hg||jl&&8<jl&&11>=jl),l_=" ",c_=!1;function rb(t,e){switch(t){case"keyup":return FC.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sb(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var $a=!1;function GC(t,e){switch(t){case"compositionend":return sb(e);case"keypress":return e.which!==32?null:(c_=!0,l_);case"textInput":return t=e.data,t===l_&&c_?null:t;default:return null}}function HC(t,e){if($a)return t==="compositionend"||!Hg&&rb(t,e)?(t=nb(),uf=Vg=Hr=null,$a=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ib&&e.locale!=="ko"?null:e.data;default:return null}}var kC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function u_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!kC[t.type]:e==="textarea"}function ab(t,e,n,i){Ka?oo?oo.push(i):oo=[i]:Ka=i,e=Qf(e,"onChange"),0<e.length&&(n=new rh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Kl=null,uc=null;function WC(t){t1(t,0)}function ah(t){var e=ql(t);if(KS(e))return t}function f_(t,e){if(t==="change")return e}var ob=!1;sr&&(sr?(Yu="oninput"in document,Yu||(tm=document.createElement("div"),tm.setAttribute("oninput","return;"),Yu=typeof tm.oninput=="function"),qu=Yu):qu=!1,ob=qu&&(!document.documentMode||9<document.documentMode));var qu,Yu,tm;function h_(){Kl&&(Kl.detachEvent("onpropertychange",lb),uc=Kl=null)}function lb(t){if(t.propertyName==="value"&&ah(uc)){var e=[];ab(e,uc,t,Fg(t)),tb(WC,e)}}function XC(t,e,n){t==="focusin"?(h_(),Kl=e,uc=n,Kl.attachEvent("onpropertychange",lb)):t==="focusout"&&h_()}function qC(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ah(uc)}function YC(t,e){if(t==="click")return ah(e)}function ZC(t,e){if(t==="input"||t==="change")return ah(e)}function jC(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Nn=typeof Object.is=="function"?Object.is:jC;function fc(t,e){if(Nn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Pm.call(e,r)||!Nn(t[r],e[r]))return!1}return!0}function Bm(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function d_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function p_(t,e){var n=d_(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=d_(n)}}function cb(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?cb(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ub(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Bm(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Bm(t.document)}return e}function kg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var KC=sr&&"documentMode"in document&&11>=document.documentMode,Ja=null,zm=null,$l=null,Fm=!1;function m_(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fm||Ja==null||Ja!==Bm(i)||(i=Ja,"selectionStart"in i&&kg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),$l&&fc($l,i)||($l=i,i=Qf(zm,"onSelect"),0<i.length&&(e=new rh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ja)))}function Fs(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Qa={animationend:Fs("Animation","AnimationEnd"),animationiteration:Fs("Animation","AnimationIteration"),animationstart:Fs("Animation","AnimationStart"),transitionrun:Fs("Transition","TransitionRun"),transitionstart:Fs("Transition","TransitionStart"),transitioncancel:Fs("Transition","TransitionCancel"),transitionend:Fs("Transition","TransitionEnd")},nm={},fb={};sr&&(fb=document.createElement("div").style,"AnimationEvent"in window||(delete Qa.animationend.animation,delete Qa.animationiteration.animation,delete Qa.animationstart.animation),"TransitionEvent"in window||delete Qa.transitionend.transition);function oa(t){if(nm[t])return nm[t];if(!Qa[t])return t;var e=Qa[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in fb)return nm[t]=e[n];return t}var hb=oa("animationend"),db=oa("animationiteration"),pb=oa("animationstart"),$C=oa("transitionrun"),JC=oa("transitionstart"),QC=oa("transitioncancel"),mb=oa("transitionend"),gb=new Map,Vm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Vm.push("scrollEnd");function ui(t,e){gb.set(t,e),aa(e,[t])}var eR=0;function ar(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=ci.identifierPrefix;var n=eR++;return t="_"+t+"t_"+n.toString(32)+"_",e.autoName=t}function g_(t){if(t==null||typeof t=="string")return t;var e=null,n=mo;if(n!==null)for(var i=0;i<n.length;i++){var r=t[n[i]];if(r!=null){if(r==="none")return"none";e=e==null?r:e+(" "+r)}}return e??t.default}function hr(t,e){return t=g_(t),e=g_(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Pf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Gn=[],eo=0,Wg=0;function oh(){for(var t=eo,e=Wg=eo=0;e<t;){var n=Gn[e];Gn[e++]=null;var i=Gn[e];Gn[e++]=null;var r=Gn[e];Gn[e++]=null;var s=Gn[e];if(Gn[e++]=null,i!==null&&r!==null){var a=i.pending;a===null?r.next=r:(r.next=a.next,a.next=r),i.pending=r}s!==0&&yb(n,r,s)}}function lh(t,e,n,i){Gn[eo++]=t,Gn[eo++]=e,Gn[eo++]=n,Gn[eo++]=i,Wg|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function Xg(t,e,n,i){return lh(t,e,n,i),Of(t)}function la(t,e){return lh(t,null,null,e),Of(t)}function yb(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var r=!1,s=t.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(r=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,r&&e!==null&&(r=31-Cn(n),t=s.hiddenUpdates,i=t[r],i===null?t[r]=[e]:i.push(e),e.lane=n|536870912),s):null}function Of(t){if(50<oc)throw oc=0,Sf=null,Error(O(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var to={};function tR(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function hn(t,e,n,i){return new tR(t,e,n,i)}function qg(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ir(t,e){var n=t.alternate;return n===null?(n=hn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&1206910976,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function vb(t,e){t.flags&=1206910978;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function hf(t,e,n,i,r,s){var a=0;if(i=t,typeof i=="function")qg(i)&&(a=1);else if(typeof i=="string")a=w3(t,n,Li.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(i){case wm:return t=hn(31,n,e,r),t.elementType=wm,t.lanes=s,t;case Za:return Ys(n.children,r,s,e);case IS:a=8,r|=24;break;case Tm:return t=hn(12,n,e,r|2),t.elementType=Tm,t.lanes=s,t;case Em:return t=hn(13,n,e,r),t.elementType=Em,t.lanes=s,t;case Am:return t=hn(19,n,e,r),t.elementType=Am,t.lanes=s,t;case Hw:case Cm:return t=r|32,t=hn(30,n,e,t),t.elementType=Cm,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Ni:a=10;break e;case US:a=9;break e;case Og:a=11;break e;case Lg:a=14;break e;case zr:a=16,i=null;break e}a=29,n=Error(O(130,t===null?"null":typeof t,"")),i=null}return e=hn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function Ys(t,e,n,i){return t=hn(7,t,i,e),t.lanes=n,t}function im(t,e,n){return t=hn(6,t,null,e),t.lanes=n,t}function xb(t){var e=hn(18,null,null,0);return e.stateNode=t,e}function rm(t,e,n){return e=hn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var y_=new WeakMap;function Xn(t,e){if(typeof t=="object"&&t!==null){var n=y_.get(t);return n!==void 0?n:(e={value:t,source:e,stack:jx(e)},y_.set(t,e),e)}return{value:t,source:e,stack:jx(e)}}var no=[],io=0,Lf=null,hc=0,Hn=[],kn=0,is=null,Pi=1,Oi="";function tr(t,e){no[io++]=hc,no[io++]=Lf,Lf=t,hc=e}function _b(t,e,n){Hn[kn++]=Pi,Hn[kn++]=Oi,Hn[kn++]=is,is=t;var i=Pi;t=Oi;var r=32-Cn(i)-1;i&=~(1<<r),n+=1;var s=32-Cn(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Pi=1<<32-Cn(e)+r|n<<r|i,Oi=s+t}else Pi=1<<s|n<<r|i,Oi=t}function ch(t){t.return!==null&&(tr(t,1),_b(t,1,0))}function Yg(t){for(;t===Lf;)Lf=no[--io],no[io]=null,hc=no[--io],no[io]=null;for(;t===is;)is=Hn[--kn],Hn[kn]=null,Oi=Hn[--kn],Hn[kn]=null,Pi=Hn[--kn],Hn[kn]=null}function Sb(t,e){Hn[kn++]=Pi,Hn[kn++]=Oi,Hn[kn++]=is,Pi=e.id,Oi=e.overflow,is=t}var Tt=null,He=null,oe=!1,Zr=null,qn=!1,Gm=Error(O(519));function rs(t){var e=Error(O(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw dc(Xn(e,t)),Gm}function v_(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[Rt]=t,e[mn]=i,n){case"dialog":ue("cancel",e),ue("close",e);break;case"iframe":case"object":case"embed":ue("load",e);break;case"video":case"audio":for(n=0;n<yc.length;n++)ue(yc[n],e);break;case"source":ue("error",e);break;case"img":case"image":case"link":ue("error",e),ue("load",e);break;case"details":ue("toggle",e);break;case"input":ue("invalid",e),$S(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ue("invalid",e);break;case"textarea":ue("invalid",e),QS(e,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||i1(e.textContent,n)?(i.popover!=null&&(ue("beforetoggle",e),ue("toggle",e)),i.onScroll!=null&&ue("scroll",e),i.onScrollEnd!=null&&ue("scrollend",e),i.onClick!=null&&(e.onclick=Di),e=!0):e=!1,e||rs(t,!0)}function If(t){for(Tt=t.return;Tt;)switch(Tt.tag){case 5:case 31:case 13:qn=!1;return;case 27:case 3:qn=!0;return;default:Tt=Tt.return}}function Ha(t){if(t!==Tt)return!1;if(!oe)return If(t),oe=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Eg(t.type,t.memoizedProps)),n=!n),n&&He&&rs(t),If(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(O(317));He=pS(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(O(317));He=pS(t)}else e===27?(e=He,cs(t.type)?(t=Rg,Rg=null,He=t):He=e):He=Tt?Yn(t.stateNode.nextSibling):null;return!0}function $s(){He=Tt=null,oe=!1}function sm(){var t=Zr;return t!==null&&(un===null?un=t:un.push.apply(un,t),Zr=null),t}function dc(t){Zr===null?Zr=[t]:Zr.push(t)}var Hm=Bi(null),ca=null,nr=null;function kr(t,e,n){ke(Hm,e._currentValue),e._currentValue=n}function rr(t){t._currentValue=Hm.current,Dt(Hm)}function df(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function km(t,e,n,i){var r=t.child;for(r!==null&&(r.return=t);r!==null;){var s=r.dependencies;if(s!==null){var a=r.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=r;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),df(s.return,n,t),i||(a=null);break e}s=o.next}}else if(r.tag===18){if(a=r.return,a===null)throw Error(O(341));a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),df(a,n,t),a=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),df(r.return,n,t),a=r.child,a=a!==null?a.sibling:null):a=r.child;if(a!==null)a.return=r;else for(a=r;a!==null;){if(a===t){a=null;break}if(r=a.sibling,r!==null){r.return=a.return,a=r;break}a=a.return}r=a}}function Js(t,e,n,i){t=null;for(var r=e,s=!1;r!==null;){if(!s){if((r.flags&524288)!==0)s=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var a=r.alternate;if(a===null)throw Error(O(387));if(a=a.memoizedProps,a!==null){var o=r.type;Nn(r.pendingProps.value,a.value)||(t!==null?t.push(o):t=[o])}}else if(r===wf.current){if(a=r.alternate,a===null)throw Error(O(387));a.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(t!==null?t.push(Ao):t=[Ao])}r=r.return}return t!==null&&km(e,t,n,i),e.flags|=262144,t!==null}function Uf(t){for(t=t.firstContext;t!==null;){if(!Nn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Qs(t){ca=t,nr=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Nt(t){return bb(ca,t)}function Zu(t,e){return ca===null&&Qs(t),bb(t,e)}function bb(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},nr===null){if(t===null)throw Error(O(308));nr=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else nr=nr.next=e;return n}var nR=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},iR=xt.unstable_scheduleCallback,rR=xt.unstable_NormalPriority,ft={$$typeof:Ni,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zg(){return{controller:new nR,data:new Map,refCount:0}}function Nc(t){t.refCount--,t.refCount===0&&iR(rR,function(){t.controller.abort()})}function x_(t,e){if((t.pendingLanes&4194048)!==0){var n=t.transitionTypes;for(n===null&&(n=t.transitionTypes=[]),t=0;t<e.length;t++){var i=e[t];n.indexOf(i)===-1&&n.push(i)}}}var Yl=null;function sR(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Jl=null,Wm=0,ea=0,lo=null;function aR(t,e){if(Jl===null){var n=Jl=[];Wm=0,ea=b0(),lo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Wm++,e.then(__,__),e}function __(){if(--Wm===0&&(Yl=null,Jl!==null)){lo!==null&&(lo.status="fulfilled");var t=Jl;Jl=null,ea=0,lo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function oR(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var r=0;r<n.length;r++)(0,n[r])(e)},function(r){for(i.status="rejected",i.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),i}var S_=$.S;$.S=function(t,e){if(VM=An(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&aR(t,e),Yl!==null)for(var n=Mo;n!==null;)x_(n,Yl),n=n.next;if(n=t.types,n!==null){for(var i=Mo;i!==null;)x_(i,n),i=i.next;if(ea!==0){i=Yl,i===null&&(i=Yl=[]);for(var r=0;r<n.length;r++){var s=n[r];i.indexOf(s)===-1&&i.push(s)}}}S_!==null&&S_(t,e)};var Zs=Bi(null);function jg(){var t=Zs.current;return t!==null?t:Ue.pooledCache}function pf(t,e){e===null?ke(Zs,Zs.current):ke(Zs,e.pool)}function Mb(){var t=jg();return t===null?null:{parent:ft._currentValue,pool:t}}var Do=Error(O(460)),Kg=Error(O(474)),uh=Error(O(542)),Bf={then:function(){}};function b_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Tb(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(Di,Di),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,T_(t),t===void 0&&!("reason"in e)?Error(O(600)):t;default:if(typeof e.status=="string")e.then(Di,Di);else{if(t=Ue,t!==null&&100<t.shellSuspendCounter)throw Error(O(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var r=e;r.status="fulfilled",r.value=i}},function(i){if(e.status==="pending"){var r=e;r.status="rejected",r.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,T_(t),t}throw js=e,Do}}function Hs(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(js=n,Do):n}}var js=null;function M_(){if(js===null)throw Error(O(459));var t=js;return js=null,t}function T_(t){if(t===Do||t===uh)throw Error(O(483))}var co=null,pc=0;function ju(t){var e=pc;return pc+=1,co===null&&(co=[]),Tb(co,t,e)}function Ir(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Ku(t,e){throw e.$$typeof===Gw?Error(O(525)):(t=Object.prototype.toString.call(e),Error(O(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Eb(t){function e(m,g){if(t){var v=m.deletions;v===null?(m.deletions=[g],m.flags|=16):v.push(g)}}function n(m,g){if(!t)return null;for(;g!==null;)e(m,g),g=g.sibling;return null}function i(m){for(var g=new Map;m!==null;)m.key===null?g.set(m.index,m):g.set(m.key,m),m=m.sibling;return g}function r(m,g){return m=ir(m,g),m.index=0,m.sibling=null,m}function s(m,g,v){return m.index=v,t?(v=m.alternate,v!==null?(v=v.index,v<g?(m.flags|=2,g):v):(m.flags|=134217730,g)):(m.flags|=1048576,g)}function a(m){return t&&m.alternate===null&&(m.flags|=134217730),m}function o(m,g,v,_){return g===null||g.tag!==6?(g=im(v,m.mode,_),g.return=m,g):(g=r(g,v),g.return=m,g)}function l(m,g,v,_){var b=v.type;return b===Za?(m=u(m,g,v.props.children,_,v.key),Ir(m,v),m):g!==null&&(g.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===zr&&Hs(b)===g.type)?(g=r(g,v.props),Ir(g,v),g.return=m,g):(g=hf(v.type,v.key,v.props,null,m.mode,_),Ir(g,v),g.return=m,g)}function c(m,g,v,_){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=rm(v,m.mode,_),g.return=m,g):(g=r(g,v.children||[]),g.return=m,g)}function u(m,g,v,_,b){return g===null||g.tag!==7?(g=Ys(v,m.mode,_,b),g.return=m,g):(g=r(g,v),g.return=m,g)}function d(m,g,v){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=im(""+g,m.mode,v),g.return=m,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Vu:return v=hf(g.type,g.key,g.props,null,m.mode,v),Ir(v,g),v.return=m,v;case Wl:return g=rm(g,m.mode,v),g.return=m,g;case zr:return g=Hs(g),d(m,g,v)}if(Xl(g)||zl(g))return g=Ys(g,m.mode,v,null),g.return=m,g;if(typeof g.then=="function")return d(m,ju(g),v);if(g.$$typeof===Ni)return d(m,Zu(m,g),v);Ku(m,g)}return null}function h(m,g,v,_){var b=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return b!==null?null:o(m,g,""+v,_);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Vu:return v.key===b?l(m,g,v,_):null;case Wl:return v.key===b?c(m,g,v,_):null;case zr:return v=Hs(v),h(m,g,v,_)}if(Xl(v)||zl(v))return b!==null?null:u(m,g,v,_,null);if(typeof v.then=="function")return h(m,g,ju(v),_);if(v.$$typeof===Ni)return h(m,g,Zu(m,v),_);Ku(m,v)}return null}function f(m,g,v,_,b){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return m=m.get(v)||null,o(g,m,""+_,b);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Vu:return m=m.get(_.key===null?v:_.key)||null,l(g,m,_,b);case Wl:return m=m.get(_.key===null?v:_.key)||null,c(g,m,_,b);case zr:return _=Hs(_),f(m,g,v,_,b)}if(Xl(_)||zl(_))return m=m.get(v)||null,u(g,m,_,b,null);if(typeof _.then=="function")return f(m,g,v,ju(_),b);if(_.$$typeof===Ni)return f(m,g,v,Zu(g,_),b);Ku(g,_)}return null}function p(m,g,v,_){for(var b=null,A=null,M=g,T=g=0,N=null;M!==null&&T<v.length;T++){M.index>T?(N=M,M=null):N=M.sibling;var C=h(m,M,v[T],_);if(C===null){M===null&&(M=N);break}t&&M&&C.alternate===null&&e(m,M),g=s(C,g,T),A===null?b=C:A.sibling=C,A=C,M=N}if(T===v.length)return n(m,M),oe&&tr(m,T),b;if(M===null){for(;T<v.length;T++)M=d(m,v[T],_),M!==null&&(g=s(M,g,T),A===null?b=M:A.sibling=M,A=M);return oe&&tr(m,T),b}for(M=i(M);T<v.length;T++)N=f(M,m,T,v[T],_),N!==null&&(t&&(C=N.alternate,C!==null&&M.delete(C.key===null?T:C.key)),g=s(N,g,T),A===null?b=N:A.sibling=N,A=N);return t&&M.forEach(function(E){return e(m,E)}),oe&&tr(m,T),b}function y(m,g,v,_){if(v==null)throw Error(O(151));for(var b=null,A=null,M=g,T=g=0,N=null,C=v.next();M!==null&&!C.done;T++,C=v.next()){M.index>T?(N=M,M=null):N=M.sibling;var E=h(m,M,C.value,_);if(E===null){M===null&&(M=N);break}t&&M&&E.alternate===null&&e(m,M),g=s(E,g,T),A===null?b=E:A.sibling=E,A=E,M=N}if(C.done)return n(m,M),oe&&tr(m,T),b;if(M===null){for(;!C.done;T++,C=v.next())C=d(m,C.value,_),C!==null&&(g=s(C,g,T),A===null?b=C:A.sibling=C,A=C);return oe&&tr(m,T),b}for(M=i(M);!C.done;T++,C=v.next())C=f(M,m,T,C.value,_),C!==null&&(t&&(N=C.alternate,N!==null&&M.delete(N.key===null?T:N.key)),g=s(C,g,T),A===null?b=C:A.sibling=C,A=C);return t&&M.forEach(function(B){return e(m,B)}),oe&&tr(m,T),b}function S(m,g,v,_){if(typeof v=="object"&&v!==null&&v.type===Za&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Vu:e:{for(var b=v.key;g!==null;){if(g.key===b){if(b=v.type,b===Za){if(g.tag===7){n(m,g.sibling),_=r(g,v.props.children),Ir(_,v),_.return=m,m=_;break e}}else if(g.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===zr&&Hs(b)===g.type){n(m,g.sibling),_=r(g,v.props),Ir(_,v),_.return=m,m=_;break e}n(m,g);break}else e(m,g);g=g.sibling}v.type===Za?(_=Ys(v.props.children,m.mode,_,v.key),Ir(_,v),_.return=m,m=_):(_=hf(v.type,v.key,v.props,null,m.mode,_),Ir(_,v),_.return=m,m=_)}return a(m);case Wl:e:{for(b=v.key;g!==null;){if(g.key===b)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){n(m,g.sibling),_=r(g,v.children||[]),_.return=m,m=_;break e}else{n(m,g);break}else e(m,g);g=g.sibling}_=rm(v,m.mode,_),_.return=m,m=_}return a(m);case zr:return v=Hs(v),S(m,g,v,_)}if(Xl(v))return p(m,g,v,_);if(zl(v)){if(b=zl(v),typeof b!="function")throw Error(O(150));return v=b.call(v),y(m,g,v,_)}if(typeof v.then=="function")return S(m,g,ju(v),_);if(v.$$typeof===Ni)return S(m,g,Zu(m,v),_);Ku(m,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,g!==null&&g.tag===6?(n(m,g.sibling),_=r(g,v),_.return=m,m=_):(n(m,g),_=im(v,m.mode,_),_.return=m,m=_),a(m)):n(m,g)}return function(m,g,v,_){try{pc=0;var b=S(m,g,v,_);return co=null,b}catch(M){if(M===Do||M===uh)throw M;var A=hn(29,M,null,m.mode);return A.lanes=_,A.return=m,A}}}var ta=Eb(!0),Ab=Eb(!1),Fr=!1;function $g(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xm(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function jr(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Kr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Se&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,e=Of(t),yb(t,null,n),e}return lh(t,i,e,n),Of(t)}function Ql(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,kS(t,n)}}function am(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var qm=!1;function ec(){if(qm){var t=lo;if(t!==null)throw t}}function tc(t,e,n,i){qm=!1;var r=t.updateQueue;Fr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=t.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,u=c=l=null,o=s;do{var h=o.lane&-536870913,f=h!==o.lane;if(f?(de&h)===h:(i&h)===h){h!==0&&h===ea&&(qm=!0),u!==null&&(u=u.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var p=t,y=o;h=e;var S=n;switch(y.tag){case 1:if(p=y.payload,typeof p=="function"){d=p.call(S,d,h);break e}d=p;break e;case 3:p.flags=p.flags&-65537|128;case 0:if(p=y.payload,h=typeof p=="function"?p.call(S,d,h):p,h==null)break e;d=Be({},d,h);break e;case 2:Fr=!0}}h=o.callback,h!==null&&(t.flags|=64,f&&(t.flags|=8192),f=r.callbacks,f===null?r.callbacks=[h]:f.push(h))}else f={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=d):u=u.next=f,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;f=o,o=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);u===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,s===null&&(r.shared.lanes=0),os|=a,t.lanes=a,t.memoizedState=d}}function wb(t,e){if(typeof t!="function")throw Error(O(191,t));t.call(e)}function Cb(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)wb(n[t],e)}var ss=Bi(null),zf=Bi(0);function E_(t,e){t=ur,ke(zf,t),ke(ss,e),ur=t|e.baseLanes}function Ym(){ke(zf,ur),ke(ss,ss.current)}function Jg(){ur=zf.current,Dt(ss),Dt(zf)}var Lt=Bi(null),Ht=null;function $r(t){var e=t.alternate;ke(Pt,Pt.current&1),ke(Lt,t),Ht===null&&(e===null||ss.current!==null||e.memoizedState!==null)&&(Ht=t)}function Zm(t){ke(Pt,Pt.current),ke(Lt,t),Ht===null&&(Ht=t)}function Rb(t){t.tag===22?(ke(Pt,Pt.current),ke(Lt,t),Ht===null&&(Ht=t)):Jr()}function Jr(){ke(Pt,Pt.current),ke(Lt,Lt.current)}function Mn(t){Dt(Lt),Ht===t&&(Ht=null),Dt(Pt)}var Pt=Bi(0);function mc(t,e){ke(Lt,Lt.current),ke(Pt,e)}function Qg(t){Dt(Pt),Dt(Lt),Ht===t&&(Ht=null)}function Ff(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Cg(n)||A0(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var or=0,ae=null,Oe=null,ut=null,Vf=!1,uo=!1,na=!1,Gf=0,gc=0,fo=null,lR=0;function Qe(){throw Error(O(321))}function e0(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Nn(t[n],e[n]))return!1;return!0}function t0(t,e,n,i,r,s){return or=s,ae=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,$.H=t===null||t.memoizedState===null?aM:oM,na=!1,s=n(i,r),na=!1,uo&&(s=Db(e,n,i,r)),Nb(t),s}function Nb(t){$.H=Hf;var e=Oe!==null&&Oe.next!==null;if(or=0,ut=Oe=ae=null,Vf=!1,gc=0,fo=null,e)throw Error(O(300));t===null||ht||(t=t.dependencies,t!==null&&Uf(t)&&(ht=!0))}function Db(t,e,n,i){ae=t;var r=0;do{if(uo&&(fo=null),gc=0,uo=!1,25<=r)throw Error(O(301));if(r+=1,ut=Oe=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}$.H=gR,s=e(n,i)}while(uo);return s}function cR(){var t=$.H,e=t.useState()[0];return e=typeof e.then=="function"?Dc(e):e,t=t.useState()[0],(Oe!==null?Oe.memoizedState:null)!==t&&(ae.flags|=1024),e}function n0(){var t=Gf!==0;return Gf=0,t}function i0(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function r0(t){if(Vf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Vf=!1}or=0,ut=Oe=ae=null,uo=!1,gc=Gf=0,fo=null}function $t(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ut===null?ae.memoizedState=ut=t:ut=ut.next=t,ut}function rt(){if(Oe===null){var t=ae.alternate;t=t!==null?t.memoizedState:null}else t=Oe.next;var e=ut===null?ae.memoizedState:ut.next;if(e!==null)ut=e,Oe=t;else{if(t===null)throw ae.alternate===null?Error(O(467)):Error(O(310));Oe=t,t={memoizedState:Oe.memoizedState,baseState:Oe.baseState,baseQueue:Oe.baseQueue,queue:Oe.queue,next:null},ut===null?ae.memoizedState=ut=t:ut=ut.next=t}return ut}function fh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Dc(t){var e=gc;return gc+=1,fo===null&&(fo=[]),t=Tb(fo,t,e),e=ae,(ut===null?e.memoizedState:ut.next)===null&&(e=e.alternate,$.H=e===null||e.memoizedState===null?aM:oM),t}function hh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Dc(t);if(t.$$typeof===Ww)return;if(t.$$typeof===Ni)return Nt(t)}throw Error(O(438,String(t)))}function s0(t){var e=null,n=ae.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=ae.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(r){return r.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=fh(),ae.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=kw;return e.index++,n}function lr(t,e){return typeof e=="function"?e(t):e}function mf(t){var e=rt();return a0(e,Oe,t)}function a0(t,e,n){var i=t.queue;if(i===null)throw Error(O(311));i.lastRenderedReducer=n;var r=t.baseQueue,s=i.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}e.baseQueue=r=s,i.pending=null}if(s=t.baseState,r===null)t.memoizedState=s;else{e=r.next;var o=a=null,l=null,c=e,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(de&d)===d:(or&d)===d){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===ea&&(u=!0);else if((or&h)===h){c=c.next,h===ea&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,a=s):l=l.next=d,ae.lanes|=h,os|=h;d=c.action,na&&n(s,d),s=c.hasEagerState?c.eagerState:n(s,d)}else h={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,a=s):l=l.next=h,ae.lanes|=d,os|=d;c=c.next}while(c!==null&&c!==e);if(l===null?a=s:l.next=o,!Nn(s,t.memoizedState)&&(ht=!0,u&&(n=lo,n!==null)))throw n;t.memoizedState=s,t.baseState=a,t.baseQueue=l,i.lastRenderedState=s}return r===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function om(t){var e=rt(),n=e.queue;if(n===null)throw Error(O(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Nn(s,e.memoizedState)||(ht=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Pb(t,e,n){var i=ae,r=rt(),s=oe;if(s){if(n===void 0)throw Error(O(407));n=n()}else n=e();var a=!Nn((Oe||r).memoizedState,n);if(a&&(r.memoizedState=n,ht=!0),r=r.queue,o0(Ib.bind(null,i,r,t),[t]),t=r.getSnapshot!==e||a||ut!==null&&(ut.memoizedState.tag&1)!==0,xo(t?9:8,{destroy:void 0},Lb.bind(null,i,r,n,e),null),t){if(i.flags|=2048,Ue===null)throw Error(O(349));s||(or&127)!==0||Ob(i,e,n)}return n}function Ob(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ae.updateQueue,e===null?(e=fh(),ae.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Lb(t,e,n,i){e.value=n,e.getSnapshot=i,Ub(e)&&Bb(t)}function Ib(t,e,n){return n(function(){Ub(e)&&Bb(t)})}function Ub(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Nn(t,n)}catch{return!0}}function Bb(t){var e=la(t,2);e!==null&&dn(e,t,2)}function jm(t){var e=$t();if(typeof t=="function"){var n=t;if(t=n(),na){Gr(!0);try{n()}finally{Gr(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:t},e}function zb(t,e,n,i){return t.baseState=n,a0(t,Oe,typeof i=="function"?i:lr)}function uR(t,e,n,i,r){if(ph(t))throw Error(O(485));if(t=e.action,t!==null){var s={payload:r,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(a){s.listeners.push(a)}};$.T!==null?n(!0):s.isTransition=!1,i(s),n=e.pending,n===null?(s.next=e.pending=s,Fb(e,s)):(s.next=n.next,e.pending=n.next=s)}}function Fb(t,e){var n=e.action,i=e.payload,r=t.state;if(e.isTransition){var s=$.T,a={};a.types=s!==null?s.types:null,$.T=a;try{var o=n(r,i),l=$.S;l!==null&&l(a,o),A_(t,e,o)}catch(c){Km(t,e,c)}finally{s!==null&&a.types!==null&&(s.types=a.types),$.T=s}}else try{s=n(r,i),A_(t,e,s)}catch(c){Km(t,e,c)}}function A_(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){w_(t,e,i)},function(i){return Km(t,e,i)}):w_(t,e,n)}function w_(t,e,n){e.status="fulfilled",e.value=n,Vb(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Fb(t,n)))}function Km(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,Vb(e),e=e.next;while(e!==i)}t.action=null}function Vb(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function Gb(t,e){return e}function C_(t,e){if(oe){var n=Ue.formState;if(n!==null){e:{var i=ae;if(oe){if(He){t:{for(var r=He,s=qn;r.nodeType!==8;){if(!s){r=null;break t}if(r=Yn(r.nextSibling),r===null){r=null;break t}}s=r.data,r=s==="F!"||s==="F"?r:null}if(r){He=Yn(r.nextSibling),i=r.data==="F!";break e}}rs(i)}i=!1}i&&(e=n[0])}}return n=$t(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gb,lastRenderedState:e},n.queue=i,n=iM.bind(null,ae,i),i.dispatch=n,i=jm(!1),s=f0.bind(null,ae,!1,i.queue),i=$t(),r={state:e,dispatch:null,action:t,pending:null},i.queue=r,n=uR.bind(null,ae,r,s,n),r.dispatch=n,i.memoizedState=t,[e,n,!1]}function R_(t){var e=rt();return Hb(e,Oe,t)}function Hb(t,e,n){if(e=a0(t,e,Gb)[0],t=mf(lr)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=Dc(e)}catch(a){throw a===Do?uh:a}else i=e;e=rt();var r=e.queue,s=r.dispatch;return n!==e.memoizedState&&(ae.flags|=2048,xo(9,{destroy:void 0},fR.bind(null,r,n),null)),[i,s,t]}function fR(t,e){t.action=e}function N_(t){var e=rt(),n=Oe;if(n!==null)return Hb(e,n,t);rt(),e=e.memoizedState,n=rt();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function xo(t,e,n,i){return t={tag:t,create:n,deps:i,inst:e,next:null},e=ae.updateQueue,e===null&&(e=fh(),ae.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function kb(){return rt().memoizedState}function gf(t,e,n,i){var r=$t();ae.flags|=t,r.memoizedState=xo(1|e,{destroy:void 0},n,i===void 0?null:i)}function dh(t,e,n,i){var r=rt();i=i===void 0?null:i;var s=r.memoizedState.inst;Oe!==null&&i!==null&&e0(i,Oe.memoizedState.deps)?r.memoizedState=xo(e,s,n,i):(ae.flags|=t,r.memoizedState=xo(1|e,s,n,i))}function D_(t,e){gf(8390656,8,t,e)}function o0(t,e){dh(2048,8,t,e)}function hR(t){ae.flags|=4;var e=ae.updateQueue;if(e===null)e=fh(),ae.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function Wb(t){var e=rt().memoizedState;return hR({ref:e,nextImpl:t}),function(){if((Se&2)!==0)throw Error(O(440));return e.impl.apply(void 0,arguments)}}function Xb(t,e){return dh(4,2,t,e)}function qb(t,e){return dh(4,4,t,e)}function Yb(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Zb(t,e,n){n=n!=null?n.concat([t]):null,dh(4,4,Yb.bind(null,e,t),n)}function l0(){}function jb(t,e){var n=rt();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&e0(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Kb(t,e){var n=rt();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&e0(e,i[1]))return i[0];if(i=t(),na){Gr(!0);try{t()}finally{Gr(!1)}}return n.memoizedState=[i,e],i}function c0(t,e,n){return n===void 0||(or&1073741824)!==0&&(de&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=HM(),ae.lanes|=t,os|=t,n)}function $b(t,e,n,i){return Nn(n,e)?n:ss.current!==null?(t=c0(t,n,i),Nn(t,e)||(ht=!0),t):(or&106)===0||(or&1073741824)!==0&&(de&261930)===0?(ht=!0,t.memoizedState=n):(t=HM(),ae.lanes|=t,os|=t,e)}function Jb(t,e,n,i,r){var s=be.p;be.p=s!==0&&8>s?s:8;var a=$.T,o={};o.types=a!==null?a.types:null,$.T=o,f0(t,!1,e,n);try{var l=r(),c=$.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=oR(l,i);nc(t,e,u,Rn(t))}else nc(t,e,i,Rn(t))}catch(d){nc(t,e,{then:function(){},status:"rejected",reason:d},Rn())}finally{be.p=s,a!==null&&o.types!==null&&(a.types=o.types),$.T=a}}function dR(){}function $m(t,e,n,i){if(t.tag!==5)throw Error(O(476));var r=Qb(t).queue;Jb(t,r,e,qs,n===null?dR:function(){return eM(t),n(i)})}function Qb(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:qs,baseState:qs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:qs},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lr,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function eM(t){var e=Qb(t);e.next===null&&(e=t.alternate.memoizedState),nc(t,e.next.queue,{},Rn())}function u0(){return Nt(Ao)}function tM(){return rt().memoizedState}function nM(){return rt().memoizedState}function pR(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Rn();t=jr(n);var i=Kr(e,t,n);i!==null&&(dn(i,e,n),Ql(i,e,n)),e={cache:Zg()},t.payload=e;return}e=e.return}}function mR(t,e,n){var i=Rn();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ph(t)?rM(e,n):(n=Xg(t,e,n,i),n!==null&&(dn(n,t,i),sM(n,e,i)))}function iM(t,e,n){var i=Rn();nc(t,e,n,i)}function nc(t,e,n,i){var r={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ph(t))rM(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Nn(o,a))return lh(t,e,r,0),Ue===null&&oh(),!1}catch{}if(n=Xg(t,e,r,i),n!==null)return dn(n,t,i),sM(n,e,i),!0}return!1}function f0(t,e,n,i){if(i={lane:2,revertLane:b0(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},ph(t)){if(e)throw Error(O(479))}else e=Xg(t,n,i,2),e!==null&&dn(e,t,2)}function ph(t){var e=t.alternate;return t===ae||e!==null&&e===ae}function rM(t,e){uo=Vf=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function sM(t,e,n){if((n&4194048)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,kS(t,n)}}var Hf={readContext:Nt,use:hh,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe,useEffectEvent:Qe},aM={readContext:Nt,use:hh,useCallback:function(t,e){return $t().memoizedState=[t,e===void 0?null:e],t},useContext:Nt,useEffect:D_,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,gf(4194308,4,Yb.bind(null,e,t),n)},useLayoutEffect:function(t,e){return gf(4194308,4,t,e)},useInsertionEffect:function(t,e){gf(4,2,t,e)},useMemo:function(t,e){var n=$t();e=e===void 0?null:e;var i=t();if(na){Gr(!0);try{t()}finally{Gr(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=$t();if(n!==void 0){var r=n(e);if(na){Gr(!0);try{n(e)}finally{Gr(!1)}}}else r=e;return i.memoizedState=i.baseState=r,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:r},i.queue=t,t=t.dispatch=mR.bind(null,ae,t),[i.memoizedState,t]},useRef:function(t){var e=$t();return t={current:t},e.memoizedState=t},useState:function(t){t=jm(t);var e=t.queue,n=iM.bind(null,ae,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:l0,useDeferredValue:function(t,e){var n=$t();return c0(n,t,e)},useTransition:function(){var t=jm(!1);return t=Jb.bind(null,ae,t.queue,!0,!1),$t().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=ae,r=$t();if(oe){if(n===void 0)throw Error(O(407));n=n()}else{if(n=e(),Ue===null)throw Error(O(349));(de&127)!==0||Ob(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,D_(Ib.bind(null,i,s,t),[t]),i.flags|=2048,xo(9,{destroy:void 0},Lb.bind(null,i,s,n,e),null),n},useId:function(){var t=$t(),e=Ue.identifierPrefix;if(oe){var n=Oi,i=Pi;n=(i&~(1<<32-Cn(i)-1)).toString(32)+n,e="_"+e+"R_"+n,n=Gf++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=lR++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:u0,useFormState:C_,useActionState:C_,useOptimistic:function(t){var e=$t();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=f0.bind(null,ae,!0,n),n.dispatch=e,[t,e]},useMemoCache:s0,useCacheRefresh:function(){return $t().memoizedState=pR.bind(null,ae)},useEffectEvent:function(t){var e=$t(),n={impl:t};return e.memoizedState=n,function(){if((Se&2)!==0)throw Error(O(440));return n.impl.apply(void 0,arguments)}}},oM={readContext:Nt,use:hh,useCallback:jb,useContext:Nt,useEffect:o0,useImperativeHandle:Zb,useInsertionEffect:Xb,useLayoutEffect:qb,useMemo:Kb,useReducer:mf,useRef:kb,useState:function(){return mf(lr)},useDebugValue:l0,useDeferredValue:function(t,e){var n=rt();return $b(n,Oe.memoizedState,t,e)},useTransition:function(){var t=mf(lr)[0],e=rt().memoizedState;return[typeof t=="boolean"?t:Dc(t),e]},useSyncExternalStore:Pb,useId:tM,useHostTransitionStatus:u0,useFormState:R_,useActionState:R_,useOptimistic:function(t,e){var n=rt();return zb(n,Oe,t,e)},useMemoCache:s0,useCacheRefresh:nM,useEffectEvent:Wb},gR={readContext:Nt,use:hh,useCallback:jb,useContext:Nt,useEffect:o0,useImperativeHandle:Zb,useInsertionEffect:Xb,useLayoutEffect:qb,useMemo:Kb,useReducer:om,useRef:kb,useState:function(){return om(lr)},useDebugValue:l0,useDeferredValue:function(t,e){var n=rt();return Oe===null?c0(n,t,e):$b(n,Oe.memoizedState,t,e)},useTransition:function(){var t=om(lr)[0],e=rt().memoizedState;return[typeof t=="boolean"?t:Dc(t),e]},useSyncExternalStore:Pb,useId:tM,useHostTransitionStatus:u0,useFormState:N_,useActionState:N_,useOptimistic:function(t,e){var n=rt();return Oe!==null?zb(n,Oe,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:s0,useCacheRefresh:nM,useEffectEvent:Wb};function lm(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Be({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Jm={enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=jr(i);r.payload=e,n!=null&&(r.callback=n),e=Kr(t,r,i),e!==null&&(dn(e,t,i),Ql(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Rn(),r=jr(i);r.tag=1,r.payload=e,n!=null&&(r.callback=n),e=Kr(t,r,i),e!==null&&(dn(e,t,i),Ql(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Rn(),i=jr(n);i.tag=2,e!=null&&(i.callback=e),e=Kr(t,i,n),e!==null&&(dn(e,t,n),Ql(e,t,n))}};function P_(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!fc(n,i)||!fc(r,s):!0}function O_(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Jm.enqueueReplaceState(e,e.state,null)}function ia(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=Be({},n));for(var r in t)n[r]===void 0&&(n[r]=t[r])}return n}function lM(t){Pf(t)}function cM(t){console.error(t)}function uM(t){Pf(t)}function kf(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function L_(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Qm(t,e,n){return n=jr(n),n.tag=3,n.payload={element:null},n.callback=function(){kf(t,e)},n}function fM(t){return t=jr(t),t.tag=3,t}function hM(t,e,n,i){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var s=i.value;t.payload=function(){return r(s)},t.callback=function(){L_(e,n,i)}}var a=n.stateNode;a!==null&&typeof a.componentDidCatch=="function"&&(t.callback=function(){L_(e,n,i),typeof r!="function"&&(Qr===null?Qr=new Set([this]):Qr.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function yR(t,e,n,i,r){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&Js(e,n,r,!0),n=Lt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ht===null?$f():n.alternate===null&&et===0&&(et=3),n.flags&=-257,n.flags|=65536,n.lanes=r,i===Bf?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),mm(t,i,r)),!1;case 22:return n.flags|=65536,i===Bf?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),mm(t,i,r)),!1}throw Error(O(435,n.tag))}return mm(t,i,r),$f(),!1}if(oe)return e=Lt.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=r,i!==Gm&&(t=Error(O(422),{cause:i}),dc(Xn(t,n)))):(i!==Gm&&(e=Error(O(423),{cause:i}),dc(Xn(e,n))),t=t.current.alternate,t.flags|=65536,r&=-r,t.lanes|=r,i=Xn(i,n),r=Qm(t.stateNode,i,r),am(t,r),et!==4&&(et=2)),!1;var s=Error(O(520),{cause:i});if(s=Xn(s,n),ac===null?ac=[s]:ac.push(s),et!==4&&(et=2),e===null)return!0;i=Xn(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=r&-r,n.lanes|=t,t=Qm(n.stateNode,i,t),am(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Qr===null||!Qr.has(s))))return n.flags|=65536,r&=-r,n.lanes|=r,r=fM(r),hM(r,t,n,i),am(n,r),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var h0=Error(O(461)),ht=!1;function yt(t,e,n,i){e.child=t===null?Ab(e,null,n,i):ta(e,t.child,n,i)}function I_(t,e,n,i,r){n=n.render;var s=e.ref;if("ref"in i){var a={};for(var o in i)o!=="ref"&&(a[o]=i[o])}else a=i;return Qs(e),i=t0(t,e,n,a,s,r),o=n0(),t!==null&&!ht?(i0(t,e,r),cr(t,e,r)):(oe&&o&&ch(e),e.flags|=1,yt(t,e,i,r),e.child)}function U_(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!qg(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,dM(t,e,s,i,r)):(t=hf(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!p0(t,r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:fc,n(a,i)&&t.ref===e.ref)return cr(t,e,r)}return e.flags|=1,t=ir(s,i),t.ref=e.ref,t.return=e,e.child=t}function dM(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(fc(s,i)&&t.ref===e.ref)if(ht=!1,e.pendingProps=i=s,p0(t,r))(t.flags&131072)!==0&&(ht=!0);else return e.lanes=t.lanes,cr(t,e,r)}return eg(t,e,n,i,r)}function pM(t,e,n,i){var r=i.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,t!==null){for(i=e.child=t.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;i=r&~s}else i=0,e.child=null;return B_(t,e,s,n,i)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&pf(e,s!==null?s.cachePool:null),s!==null?E_(e,s):Ym(),Rb(e);else return i=e.lanes=536870912,B_(t,e,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(pf(e,s.cachePool),E_(e,s),Jr(),e.memoizedState=null):(t!==null&&pf(e,null),Ym(),Jr());return yt(t,e,r,n),e.child}function ic(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function B_(t,e,n,i,r){var s=jg();return s=s===null?null:{parent:ft._currentValue,pool:s},e.memoizedState={baseLanes:n,cachePool:s},t!==null&&pf(e,null),Ym(),Rb(e),t!==null&&Js(t,e,i,!0),e.childLanes=r,null}function yf(t,e){return e=mh({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function z_(t,e,n){return ta(e,t.child,null,n),t=yf(e,e.pendingProps),t.flags|=2,Mn(e),e.memoizedState=null,t}function vR(t,e,n){var i=e.pendingProps,r=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(oe){if(i.mode==="hidden")return t=yf(e,i),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ic(null,t);if(Zm(e),(t=He)?(t=p1(t,qn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:is!==null?{id:Pi,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},n=xb(t),n.return=e,e.child=n,Tt=e,He=null)):t=null,t===null)throw rs(e);return e.lanes=536870912,null}return yf(e,i)}var s=t.memoizedState;if(s!==null){var a=s.dehydrated;if(Zm(e),r)if(e.flags&256)e.flags&=-257,e=z_(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(O(558));else if(ht||Js(t,e,n,!1),r=(n&t.childLanes)!==0,ht||r){if(ss.current===null){if(i=Ue,i!==null&&(a=WS(i,n),a!==0&&a!==s.retryLane))throw s.retryLane=a,la(t,a),dn(i,t,a),h0;$f()}e=z_(t,e,n)}else t=s.treeContext,He=Yn(a.nextSibling),Tt=e,oe=!0,Zr=null,qn=!1,t!==null&&Sb(e,t),e=yf(e,i),e.flags|=134221824;return e}return t=ir(t.child,{mode:i.mode,children:i.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Wa(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(O(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function eg(t,e,n,i,r){return Qs(e),n=t0(t,e,n,i,void 0,r),i=n0(),t!==null&&!ht?(i0(t,e,r),cr(t,e,r)):(oe&&i&&ch(e),e.flags|=1,yt(t,e,n,r),e.child)}function F_(t,e,n,i,r,s){return Qs(e),e.updateQueue=null,n=Db(e,i,n,r),Nb(t),i=n0(),t!==null&&!ht?(i0(t,e,s),cr(t,e,s)):(oe&&i&&ch(e),e.flags|=1,yt(t,e,n,s),e.child)}function V_(t,e,n,i,r){if(Qs(e),e.stateNode===null){var s=to,a=n.contextType;typeof a=="object"&&a!==null&&(s=Nt(a)),s=new n(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Jm,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},$g(e),a=n.contextType,s.context=typeof a=="object"&&a!==null?Nt(a):to,s.state=e.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(lm(e,n,a,i),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(a=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),a!==s.state&&Jm.enqueueReplaceState(s,s.state,null),tc(e,i,s,r),ec(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=ia(n,o);s.props=l;var c=s.context,u=n.contextType;a=to,typeof u=="object"&&u!==null&&(a=Nt(u));var d=n.getDerivedStateFromProps;u=typeof d=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,u||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==a)&&O_(e,s,i,a),Fr=!1;var h=e.memoizedState;s.state=h,tc(e,i,s,r),ec(),c=e.memoizedState,o||h!==c||Fr?(typeof d=="function"&&(lm(e,n,d,i),c=e.memoizedState),(l=Fr||P_(e,n,l,i,h,c,a))?(u||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),s.props=i,s.state=c,s.context=a,i=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,Xm(t,e),a=e.memoizedProps,u=ia(n,a),s.props=u,d=e.pendingProps,h=s.context,c=n.contextType,l=to,typeof c=="object"&&c!==null&&(l=Nt(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==d||h!==l)&&O_(e,s,i,l),Fr=!1,h=e.memoizedState,s.state=h,tc(e,i,s,r),ec();var f=e.memoizedState;a!==d||h!==f||Fr||t!==null&&t.dependencies!==null&&Uf(t.dependencies)?(typeof o=="function"&&(lm(e,n,o,i),f=e.memoizedState),(u=Fr||P_(e,n,u,i,h,f,l)||t!==null&&t.dependencies!==null&&Uf(t.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,f,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,f,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=f),s.props=i,s.state=f,s.context=l,i=u):(typeof s.componentDidUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&h===t.memoizedState||(e.flags|=1024),i=!1)}return s=i,Wa(t,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&i?(e.child=ta(e,t.child,null,r),e.child=ta(e,null,n,r)):yt(t,e,n,r),e.memoizedState=s.state,t=e.child):t=cr(t,e,r),t}function G_(t,e,n,i){return $s(),e.flags|=256,yt(t,e,n,i),e.child}var tg={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ng(t){return{baseLanes:t,cachePool:Mb()}}function ig(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=En),t}function mM(t,e,n){var i=e.pendingProps,r=!1,s=(e.flags&128)!==0,a;if((a=s)||(a=t!==null&&t.memoizedState===null?!1:(Pt.current&2)!==0),a&&(r=!0,e.flags&=-129),a=(e.flags&32)!==0,e.flags&=-33,t===null){if(oe){if(r?$r(e):Jr(),(t=He)?(t=p1(t,qn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:is!==null?{id:Pi,overflow:Oi}:null,retryLane:536870912,hydrationErrors:null},n=xb(t),n.return=e,e.child=n,Tt=e,He=null)):t=null,t===null)throw rs(e);return A0(t)?e.lanes=32:e.lanes=536870912,null}return s=i.children,i=i.fallback,r?(Jr(),r=e.mode,s=mh({mode:"hidden",children:s},r),i=Ys(i,r,n,null),s.return=e,i.return=e,s.sibling=i,e.child=s,i=e.child,i.memoizedState=ng(n),i.childLanes=ig(t,a,n),e.memoizedState=tg,ic(null,i)):($r(e),d0(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return xR(t,e,s,a,i,l,o,n)}return r?(Jr(),r=i.fallback,s=e.mode,o=t.child,l=o.sibling,i=ir(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?r=ir(l,r):(r=Ys(r,s,n,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,ic(null,i),i=e.child,r=t.child.memoizedState,r===null?r=ng(n):(s=r.cachePool,s!==null?(o=ft._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=Mb(),r={baseLanes:r.baseLanes|n,cachePool:s}),i.memoizedState=r,i.childLanes=ig(t,a,n),e.memoizedState=tg,ic(t.child,i)):($r(e),n=t.child,t=n.sibling,n=ir(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(a=e.deletions,a===null?(e.deletions=[t],e.flags|=16):a.push(t)),e.child=n,e.memoizedState=null,n)}function d0(t,e){return e=mh({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function mh(t,e){return t=hn(22,t,null,e),t.lanes=0,t}function $u(t,e,n){return ta(e,t.child,null,n),t=d0(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function xR(t,e,n,i,r,s,a,o){if(n)return e.flags&256?($r(e),e.flags&=-257,$u(t,e,o)):e.memoizedState!==null?(Jr(),e.child=t.child,e.flags|=128,null):(Jr(),s=r.fallback,a=e.mode,r=mh({mode:"visible",children:r.children},a),s=Ys(s,a,o,null),s.flags|=2,r.return=e,s.return=e,r.sibling=s,e.child=r,ta(e,t.child,null,o),r=e.child,r.memoizedState=ng(o),r.childLanes=ig(t,i,o),e.memoizedState=tg,ic(null,r));if($r(e),A0(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(r=Error(O(419)),r.stack="",r.digest=i,dc({value:r,source:null,stack:null})),$u(t,e,o)}if(ht||Js(t,e,o,!1),i=(o&t.childLanes)!==0,ht||i){if(ss.current!==null)return $u(t,e,o);if(i=Ue,i!==null&&(r=WS(i,o),r!==0&&r!==a.retryLane))throw a.retryLane=r,la(t,r),dn(i,t,r),h0;return Cg(s)||$f(),$u(t,e,o)}return Cg(s)?(e.flags|=192,e.child=t.child,null):(t=a.treeContext,He=Yn(s.nextSibling),Tt=e,oe=!0,Zr=null,qn=!1,t!==null&&Sb(e,t),e=d0(e,r.children),e.flags|=134221824,e)}function H_(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),df(t.return,e,n)}function k_(t){for(var e=null;t!==null;){var n=t.alternate;n!==null&&Ff(n)===null&&(e=t),t=t.sibling}return e}function Ju(t,e,n,i,r,s){var a=t.memoizedState;a===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r,treeForkCount:s}:(a.isBackwards=e,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=r,a.treeForkCount=s)}function cm(t){var e=t.child;for(t.child=null;e!==null;){var n=e.sibling;e.sibling=t.child,t.child=e,e=n}}function rg(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;i=i.children;var a=Pt.current;if(e.flags&128)return mc(e,a),null;var o=(a&2)!==0;if(o?(a=a&1|2,e.flags|=128):a&=1,mc(e,a),r==="backwards"&&t!==null?(cm(t),yt(t,e,i,n),cm(t)):yt(t,e,i,n),i=oe?hc:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&H_(t,n,e);else if(t.tag===19)H_(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(r){case"backwards":n=k_(e.child),n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null,cm(e)),Ju(e,!0,r,null,s,i);break;case"unstable_legacy-backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Ff(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Ju(e,!0,n,null,s,i);break;case"together":Ju(e,!1,null,null,void 0,i);break;case"independent":e.memoizedState=null;break;default:n=k_(e.child),n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Ju(e,!1,r,n,s,i)}return e.child}function W_(t,e,n){var i=e.pendingProps;return kr(e,e.type,i.value),yt(t,e,i.children,n),e.child}function cr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),os|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(Js(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(O(153));if(e.child!==null){for(t=e.child,n=ir(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ir(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function p0(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Uf(t)))}function _R(t,e,n){switch(e.tag){case 3:Cf(e,e.stateNode.containerInfo),kr(e,ft,t.memoizedState.cache),$s();break;case 27:case 5:Dm(e);break;case 4:Cf(e,e.stateNode.containerInfo);break;case 10:kr(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Zm(e),null;break;case 13:var i=e.memoizedState;if(i!==null){if(i.dehydrated!==null)return $r(e),e.flags|=128,null;i=Js(t,e,n,!1);var r=e.child.childLanes;return i||(n&r)!==0?mM(t,e,n):($r(e),t=cr(t,e,n),t!==null?t.sibling:null)}$r(e);break;case 19:if(e.flags&128)return rg(t,e,n);if(r=(t.flags&128)!==0,i=(n&e.childLanes)!==0,i||(Js(t,e,n,!1),i=(n&e.childLanes)!==0),r){if(i)return rg(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),mc(e,Pt.current),i)break;return null;case 22:return e.lanes=0,pM(t,e,n,e.pendingProps);case 24:kr(e,ft,t.memoizedState.cache)}return cr(t,e,n)}function gM(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)ht=!0;else{if(!p0(t,n)&&(e.flags&128)===0)return ht=!1,_R(t,e,n);ht=(t.flags&131072)!==0}else ht=!1,oe&&(e.flags&1048576)!==0&&_b(e,hc,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(t=Hs(e.elementType),e.type=t,typeof t=="function")qg(t)?(i=ia(t,i),e.tag=1,e=V_(null,e,t,i,n)):(e.tag=0,e=eg(null,e,t,i,n));else{if(t!=null){var r=t.$$typeof;if(r===Og){e.tag=11,e=I_(null,e,t,i,n);break e}else if(r===Lg){e.tag=14,e=U_(null,e,t,i,n);break e}else if(r===Ni){e.tag=10,e.type=t,e=W_(null,e,n);break e}}throw e=Rm(t)||t,Error(O(306,e,""))}}return e;case 0:return eg(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,r=ia(i,e.pendingProps),V_(t,e,i,r,n);case 3:e:{if(Cf(e,e.stateNode.containerInfo),t===null)throw Error(O(387));i=e.pendingProps;var s=e.memoizedState;r=s.element,Xm(t,e),tc(e,i,null,n);var a=e.memoizedState;if(i=a.cache,kr(e,ft,i),i!==s.cache&&km(e,[ft],n,!0),ec(),i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=G_(t,e,i,n);break e}else if(i!==r){r=Xn(Error(O(424)),e),dc(r),e=G_(t,e,i,n);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,He=Yn(t.firstChild),Tt=e,oe=!0,Zr=null,qn=!0,n=Ab(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if($s(),i===r){e=cr(t,e,n);break e}yt(t,e,i,n)}e=e.child}return e;case 26:return Wa(t,e),t===null?(n=yS(e.type,null,e.pendingProps,null))?e.memoizedState=n:oe||(e.stateNode=s1(e.type,e.pendingProps,Yr.current,e)):e.memoizedState=yS(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Dm(e),t===null&&oe&&(i=e.stateNode=m1(e.type,e.pendingProps,Yr.current),Tt=e,qn=!0,r=He,cs(e.type)?(Rg=r,He=Yn(i.firstChild)):He=r),yt(t,e,e.pendingProps.children,n),Wa(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&oe&&((r=i=He)&&(i=h3(i,e.type,e.pendingProps,qn),i!==null?(e.stateNode=i,Tt=e,He=Yn(i.firstChild),qn=!1,r=!0):r=!1),r||rs(e)),Dm(e),r=e.type,s=e.pendingProps,a=t!==null?t.memoizedProps:null,i=s.children,Eg(r,s)?i=null:a!==null&&Eg(r,a)&&(e.flags|=32),e.memoizedState!==null&&(r=t0(t,e,cR,null,null,n),Ao._currentValue=r),Wa(t,e),yt(t,e,i,n),e.child;case 6:return t===null&&oe&&((t=n=He)&&(n=d3(n,e.pendingProps,qn),n!==null?(e.stateNode=n,Tt=e,He=null,t=!0):t=!1),t||rs(e)),null;case 13:return mM(t,e,n);case 4:return Cf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ta(e,null,i,n):yt(t,e,i,n),e.child;case 11:return I_(t,e,e.type,e.pendingProps,n);case 7:return i=e.pendingProps,Wa(t,e),yt(t,e,i,n),e.child;case 8:return yt(t,e,e.pendingProps.children,n),e.child;case 12:return yt(t,e,e.pendingProps.children,n),e.child;case 10:return W_(t,e,n);case 9:return r=e.type._context,i=e.pendingProps.children,Qs(e),r=Nt(r),i=i(r),e.flags|=1,yt(t,e,i,n),e.child;case 14:return U_(t,e,e.type,e.pendingProps,n);case 15:return dM(t,e,e.type,e.pendingProps,n);case 19:return rg(t,e,n);case 31:return vR(t,e,n);case 22:return pM(t,e,n,e.pendingProps);case 24:return Qs(e),i=Nt(ft),t===null?(r=jg(),r===null&&(r=Ue,s=Zg(),r.pooledCache=s,s.refCount++,s!==null&&(r.pooledCacheLanes|=n),r=s),e.memoizedState={parent:i,cache:r},$g(e),kr(e,ft,r)):((t.lanes&n)!==0&&(Xm(t,e),tc(e,null,null,n),ec()),r=t.memoizedState,s=e.memoizedState,r.parent!==i?(r={parent:i,cache:i},e.memoizedState=r,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=r),kr(e,ft,i)):(i=s.cache,kr(e,ft,i),i!==r.cache&&km(e,[ft],n,!0))),yt(t,e,e.pendingProps.children,n),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=e.pendingProps,i.name!=null&&i.name!=="auto"?e.flags|=t===null?18882560:18874368:oe&&ch(e),t!==null&&t.memoizedProps.name!==i.name?e.flags|=4194816:Wa(t,e),yt(t,e,i.children,n),e.child;case 29:throw e.pendingProps}throw Error(O(156,e.tag))}function er(t){t.flags|=4}function um(t,e,n,i,r){var s;if((s=(t.mode&32)!==0)&&(s=n===null?_S(e,i):_S(e,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),s){if(t.flags|=16777216,(r&335544128)===r)if(t.stateNode.complete)t.flags|=8192;else if(XM())t.flags|=8192;else throw js=Bf,Kg}else t.flags&=-16777217}function X_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!x1(e))if(XM())t.flags|=8192;else throw js=Bf,Kg}function Qu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?GS():536870912,t.lanes|=e,_o|=e)}function Vl(t,e){if(!oe)switch(t.tailMode){case"visible":break;case"collapsed":for(var n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null;break;default:for(e=t.tail,n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null}}function Ge(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&1206910976,i|=r.flags&1206910976,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function SR(t,e,n){var i=e.pendingProps;switch(Yg(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ge(e),null;case 1:return Ge(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),rr(ft),go(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Ha(e)?er(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,sm())),Ge(e),null;case 26:var r=e.type,s=e.memoizedState;return t===null?(er(e),s!==null?(Ge(e),X_(e,s)):(Ge(e),um(e,r,null,i,n))):s?s!==t.memoizedState?(er(e),Ge(e),X_(e,s)):(Ge(e),e.flags&=-16777217):(t=t.memoizedProps,t!==i&&er(e),Ge(e),um(e,r,t,i,n)),null;case 27:if(Rf(e),n=Yr.current,r=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&er(e);else{if(!i){if(e.stateNode===null)throw Error(O(166));return Ge(e),e.subtreeFlags&=-33554433,null}t=Li.current,Ha(e)?v_(e,t):(t=m1(r,i,n),e.stateNode=t,er(e))}return Ge(e),e.subtreeFlags&=-33554433,null;case 5:if(Rf(e),r=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&er(e);else{if(!i){if(e.stateNode===null)throw Error(O(166));return Ge(e),e.subtreeFlags&=-33554433,null}if(s=Li.current,Ha(e))v_(e,s);else{var a=xc(Yr.current);switch(s){case 1:s=a.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:s=a.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":s=a.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":s=a.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":s=a.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?a.createElement("select",{is:i.is}):a.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?a.createElement(r,{is:i.is}):a.createElement(r)}}s[Rt]=e,s[mn]=i;e:for(a=e.child;a!==null;){if(a.tag===5||a.tag===6)s.appendChild(a.stateNode);else if(a.tag!==4&&a.tag!==27&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;a=a.return}a.sibling.return=a.return,a=a.sibling}e.stateNode=s;e:switch(Ot(s,r,i),r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&er(e)}}return Ge(e),e.subtreeFlags&=-33554433,um(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&er(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(O(166));if(t=Yr.current,Ha(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,r=Tt,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}t[Rt]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||i1(t.nodeValue,n)),t||rs(e,!0)}else t=xc(t).createTextNode(i),t[Rt]=e,e.stateNode=t}return Ge(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(i=Ha(e),n!==null){if(t===null){if(!i)throw Error(O(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(O(557));t[Rt]=e}else $s(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ge(e),t=!1}else n=sm(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Mn(e),e):(Mn(e),null);if((e.flags&128)!==0)throw Error(O(558))}return Ge(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(r=Ha(e),i!==null&&i.dehydrated!==null){if(t===null){if(!r)throw Error(O(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(O(317));r[Rt]=e}else $s(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ge(e),r=!1}else r=sm(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=r),r=!0;if(!r)return e.flags&256?(Mn(e),e):(Mn(e),null)}return Mn(e),(e.flags&128)!==0?(e.lanes=n,e):(n=i!==null,t=t!==null&&t.memoizedState!==null,n&&(i=e.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==r&&(i.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),Qu(e,e.updateQueue),Ge(e),null);case 4:return go(),t===null&&M0(e.stateNode.containerInfo),e.flags|=67108864,Ge(e),null;case 10:return rr(e.type),Ge(e),null;case 19:if(Qg(e),i=e.memoizedState,i===null)return Ge(e),null;if(r=(e.flags&128)!==0,s=i.rendering,s===null)if(r)Vl(i,!1);else{if(et!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Ff(t),s!==null){for(e.flags|=128,Vl(i,!1),t=s.updateQueue,e.updateQueue=t,Qu(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)vb(n,t),n=n.sibling;return mc(e,Pt.current&1|2),oe&&tr(e,i.treeForkCount),e.child}t=t.sibling}i.tail!==null&&An()>jf&&(e.flags|=128,r=!0,Vl(i,!1),e.lanes=4194304)}else{if(!r)if(t=Ff(s),t!==null){if(e.flags|=128,r=!0,t=t.updateQueue,e.updateQueue=t,Qu(e,t),Vl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!s.alternate&&!oe)return Ge(e),null}else 2*An()-i.renderingStartTime>jf&&n!==536870912&&(e.flags|=128,r=!0,Vl(i,!1),e.lanes=4194304);i.isBackwards?(s.sibling=e.child,e.child=s):(t=i.last,t!==null?t.sibling=s:e.child=s,i.last=s)}if(i.tail!==null){t=i.tail;e:{for(n=t;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return i.rendering=t,i.tail=t.sibling,i.renderingStartTime=An(),t.sibling=null,s=Pt.current,s=r?s&1|2:s&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||oe?mc(e,s):(n=s,ke(Lt,e),ke(Pt,n),Ht===null&&(Ht=e)),oe&&tr(e,i.treeForkCount),t}return Ge(e),null;case 22:case 23:return Mn(e),Jg(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?(n&536870912)!==0&&(e.flags&128)===0&&(Ge(e),e.subtreeFlags&6&&(e.flags|=8192)):Ge(e),n=e.updateQueue,n!==null&&Qu(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Dt(Zs),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),rr(ft),Ge(e),null;case 25:return null;case 30:return e.flags|=33554432,Ge(e),null}throw Error(O(156,e.tag))}function bR(t,e){switch(Yg(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return rr(ft),go(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Rf(e),null;case 31:if(e.memoizedState!==null){if(Mn(e),e.alternate===null)throw Error(O(340));$s()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Mn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(O(340));$s()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Qg(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return go(),null;case 10:return rr(e.type),null;case 22:case 23:return Mn(e),Jg(),t!==null&&Dt(Zs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return rr(ft),null;case 25:return null;default:return null}}function yM(t,e){switch(Yg(e),e.tag){case 3:rr(ft),go();break;case 26:case 27:case 5:Rf(e);break;case 4:go();break;case 31:e.memoizedState!==null&&Mn(e);break;case 13:Mn(e);break;case 19:Qg(e);break;case 10:rr(e.type);break;case 22:case 23:Mn(e),Jg(),t!==null&&Dt(Zs);break;case 24:rr(ft)}}function Pc(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&t)===t){i=void 0;var s=n.create,a=n.inst;i=s(),a.destroy=i}n=n.next}while(n!==r)}}catch(o){De(e,e.return,o)}}function as(t,e,n){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var s=r.next;i=s;do{if((i.tag&t)===t){var a=i.inst,o=a.destroy;if(o!==void 0){a.destroy=void 0,r=e;var l=n,c=o;try{c()}catch(u){De(r,l,u)}}}i=i.next}while(i!==s)}}catch(u){De(e,e.return,u)}}function vM(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{Cb(e,n)}catch(i){De(t,t.return,i)}}}function xM(t,e,n){n.props=ia(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){De(t,e,i)}}function Ci(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var i=t.stateNode;break;case 30:var r=t.stateNode,s=ar(t.memoizedProps,r);(r.ref===null||r.ref.name!==s)&&(r.ref=c1(s)),i=r.ref;break;case 7:if(t.stateNode===null){var a=new Dn(t);pn(t.child,!1,u3,a,void 0,void 0),t.stateNode=a}i=t.stateNode;break;default:i=t.stateNode}typeof n=="function"?t.refCleanup=n(i):n.current=i}}catch(o){De(t,e,o)}}function Ct(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(r){De(t,e,r)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){De(t,e,r)}else n.current=null}function Wf(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var n=0;n<e.length;n++)d1(t.stateNode,e[n])}function q_(t){for(var e=t.return;e!==null&&(g0(e)&&d1(t.stateNode,e.stateNode),!m0(e));)e=e.return}function rc(t){for(var e=t.return;e!==null&&(g0(e)&&f3(t.stateNode,e.stateNode),!m0(e));)e=e.return}function m0(t){return t.tag===5||t.tag===3||t.tag===27}function g0(t){return t&&t.tag===7&&t.stateNode!==null}function sg(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(r){De(t,t.return,r)}}function fm(t,e,n){try{var i=t.stateNode;qR(i,t.type,n,e),i[mn]=e}catch(r){De(t,t.return,r)}}function _M(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&cs(t.type)||t.tag===4}function hm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||_M(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&cs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ag(t,e,n,i){var r=t.tag;if(r===5||r===6)r=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(r,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(r),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Di)),Wf(t,i),xe=!0;else if(r!==4&&(r===27&&(Wf(t,i),i=null,cs(t.type)&&(n=t.stateNode,e=null)),t=t.child,t!==null))for(ag(t,e,n,i),t=t.sibling;t!==null;)ag(t,e,n,i),t=t.sibling}function Xf(t,e,n,i){var r=t.tag;if(r===5||r===6)r=t.stateNode,e?n.insertBefore(r,e):n.appendChild(r),Wf(t,i),xe=!0;else if(r!==4&&(r===27&&(Wf(t,i),i=null,cs(t.type)&&(n=t.stateNode)),t=t.child,t!==null))for(Xf(t,e,n,i),t=t.sibling;t!==null;)Xf(t,e,n,i),t=t.sibling}function SM(t){var e=t.stateNode,n=t.memoizedProps;try{for(var i=t.type,r=e.attributes;r.length;)e.removeAttributeNode(r[0]);Ot(e,i,n),e[Rt]=t,e[mn]=n}catch(s){De(t,t.return,s)}}var qf=!1,Tn=null;function Y_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(qf=!0)}var Ri=null;function Z_(){var t=Ri;return Ri=null,t}var fn=0;function Po(t,e,n,i,r){return fn=0,bM(t.child,e,n,i,r)}function bM(t,e,n,i,r){for(var s=!1;t!==null;){if(t.tag===5){var a=t.stateNode;if(i!==null){var o=Ag(a);i.push(o),o.view&&(s=!0)}else s||Ag(a).view&&(s=!0);qf=!0,a1(a,fn===0?e:e+"_"+fn,n),fn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r||bM(t.child,e,n,i,r)&&(s=!0));t=t.sibling}return s}function Ui(t,e){for(;t!==null;)t.tag===5?o1(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Ui(t.child,e)),t=t.sibling}function vf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(vf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(O(544));var n=e.name;e=hr(e.default,e.share),e!=="none"&&(Po(t,n,e,null,!1)||Ui(t.child,!1))}t=t.sibling}}function og(t,e){if(t.tag===30){var n=t.stateNode,i=t.memoizedProps,r=ar(i,n),s=hr(i.default,n.paired?i.share:i.enter);s!=="none"?Po(t,r,s,null,!1)?(vf(t),n.paired||e||So(t,i.onEnter)):Ui(t.child,!1):vf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)og(t,e),t=t.sibling;else vf(t)}function lg(t){if(Tn!==null&&Tn.size!==0){var e=Tn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var r=e.get(i);if(r!==void 0){var s=hr(n.default,n.share);if(s!=="none"&&(Po(t,i,s,null,!1)?(s=t.stateNode,r.paired=s,s.paired=r,So(t,n.onShare)):Ui(t.child,!1)),e.delete(i),e.size===0)break}}}lg(t)}t=t.sibling}}}function cg(t){if(t.tag===30){var e=t.memoizedProps,n=ar(e,t.stateNode),i=Tn!==null?Tn.get(n):void 0,r=hr(e.default,i!==void 0?e.share:e.exit);r!=="none"&&(Po(t,n,r,null,!1)?i!==void 0?(r=t.stateNode,i.paired=r,r.paired=i,Tn.delete(n),So(t,e.onShare)):So(t,e.onExit):Ui(t.child,!1)),Tn!==null&&lg(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)cg(t),t=t.sibling;else Tn!==null&&lg(t)}function MM(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,n=ar(e,t.stateNode);e=hr(e.default,e.update),t.flags&=-5,e!=="none"&&Po(t,n,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&MM(t);t=t.sibling}}function ug(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Ui(t.child,!1))}ug(t)}t=t.sibling}}function xf(t){if(t.tag===30)t.stateNode.paired=null,Ui(t.child,!1),ug(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xf(t),t=t.sibling;else ug(t)}function TM(t){for(t=t.child;t!==null;)t.tag===30?Ui(t.child,!1):(t.subtreeFlags&33554432)!==0&&TM(t),t=t.sibling}function y0(t,e,n,i,r,s,a){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&fn<s.length){var c=s[fn],u=Ag(l);(c.view||u.view)&&(o=!0);var d;if(d=(t.flags&4)===0)if(u.clip)d=!0;else{d=c.rect;var h=u.rect;d=d.y!==h.y||d.x!==h.x||d.height!==h.height||d.width!==h.width}d&&(t.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&a1(l,fn===0?n:n+"_"+fn,r),o&&(t.flags&4)!==0||(Ri===null&&(Ri=[]),Ri.push(l,fn===0?i:i+"_"+fn,e.memoizedProps)),fn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a?t.flags|=e.flags&32:y0(t,e.child,n,i,r,s,a)&&(o=!0));e=e.sibling}return o}function EM(t,e){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=t.stateNode,r=ar(n,i),s=hr(n.default,n.update);if(e){i=i.clones;var a=i===null?null:i.map(JR)}else a=t.memoizedState,t.memoizedState=null;i=t;var o=t.child;fn=0,r=y0(i,o,r,r,s,a,!1),(t.flags&4)!==0&&r&&(e||So(t,n.onUpdate))}else(t.subtreeFlags&33554432)!==0&&EM(t,e);t=t.sibling}}var St=!1,Te=!1,Ei=!1,dm=!1,j_=typeof WeakSet=="function"?WeakSet:Set,bt=null,Ai=!1,Zl=!1,Yf=!1,fg=!1;function MR(t,e,n){if(t=t.containerInfo,Mg=wo,t=ub(t),kg(t)){if("selectionStart"in t)var i={start:t.selectionStart,end:t.selectionEnd};else e:{i=(i=t.ownerDocument)&&i.defaultView||window;var r=i.getSelection&&i.getSelection();if(r&&r.rangeCount!==0){i=r.anchorNode;var s=r.anchorOffset,a=r.focusNode;r=r.focusOffset;try{i.nodeType,a.nodeType}catch{i=null;break e}var o=0,l=-1,c=-1,u=0,d=0,h=t,f=null;t:for(;;){for(var p;h!==i||s!==0&&h.nodeType!==3||(l=o+s),h!==a||r!==0&&h.nodeType!==3||(c=o+r),h.nodeType===3&&(o+=h.nodeValue.length),(p=h.firstChild)!==null;)f=h,h=p;for(;;){if(h===t)break t;if(f===i&&++u===s&&(l=o),f===a&&++d===r&&(c=o),(p=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=p}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Tg={focusedElem:t,selectionRange:i},wo=!1,n=(n&335544064)===n,bt=e,e=n?9270:1024;bt!==null;){if(t=bt,n&&(i=t.deletions,i!==null))for(s=0;s<i.length;s++)n&&cg(i[s]);if(t.alternate===null&&(t.flags&2)!==0)n&&Y_(t),ef(n);else{if(t.tag===22){if(i=t.alternate,t.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&cg(i),ef(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Y_(t),ef(n);continue}}i=t.child,(t.subtreeFlags&e)!==0&&i!==null?(i.return=t,bt=i):(n&&MM(t),ef(n))}}Tn=null}function ef(t){for(;bt!==null;){var e=bt,n=t,i=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((r&1024)!==0&&i!==null){n=void 0,r=i.memoizedProps,i=i.memoizedState;var s=e.stateNode;try{var a=ia(e.type,r);n=s.getSnapshotBeforeUpdate(a,i),s.__reactInternalSnapshotBeforeUpdate=n}catch(o){De(e,e.return,o)}}break;case 3:if((r&1024)!==0){if(i=e.stateNode.containerInfo,n=i.nodeType,n===9)wg(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":wg(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=ar(i.memoizedProps,i.stateNode),r=e.memoizedProps,r=hr(r.default,r.update),r!=="none"&&Po(i,n,r,i.memoizedState=[],!0));break;default:if((r&1024)!==0)throw Error(O(163))}if(i=e.sibling,i!==null){i.return=e.return,bt=i;break}bt=e.return}}function AM(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n),i&4&&Pc(5,n);break;case 1:if(wi(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(a){De(n,n.return,a)}else{var r=ia(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(r,e,t.__reactInternalSnapshotBeforeUpdate)}catch(a){De(n,n.return,a)}}i&64&&vM(n),i&512&&Ci(n,n.return);break;case 3:if(wi(t,n),i&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{Cb(t,e)}catch(a){De(n,n.return,a)}}break;case 27:e===null&&i&4&&SM(n);case 26:case 5:wi(t,n),e===null&&i&4&&sg(n),i&512&&Ci(n,n.return);break;case 12:wi(t,n);break;case 31:wi(t,n),i&4&&NM(t,n);break;case 13:wi(t,n),i&4&&DM(t,n),i&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=IR.bind(null,n),p3(t,n))));break;case 22:if(i=n.memoizedState!==null||St,!i){var s=e!==null&&e.memoizedState!==null||Te;e=St,r=Te,St=i,(Te=s)&&!r?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),ai(t,n,i)):wi(t,n),St=e,Te=r}break;case 30:wi(t,n),i&512&&Ci(n,n.return);break;case 7:i&512&&Ci(n,n.return);default:wi(t,n)}}function hg(t,e){for(t=t.child;t!==null;)wM(t,e),t=t.sibling}function wM(t,e){switch(t.tag){case 5:case 26:try{var n=t.stateNode;if(e){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var r=t.stateNode,s=t.memoizedProps.style,a=s!=null&&s.hasOwnProperty("display")?s.display:null;r.style.display=a==null||typeof a=="boolean"?"":(""+a).trim()}}catch(l){De(t,t.return,l)}dg(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,xe=!0}catch(l){De(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?fS(o,!0):fS(t.stateNode,!1)}catch(l){De(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&hg(t,e);break;default:hg(t,e)}}function dg(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var n=t,i=e;switch(n.tag){case 4:wM(n,i);break e;case 22:n.memoizedState===null&&dg(n,i);break e;default:dg(n,i)}}t=t.sibling}}function CM(t){var e=t.alternate;e!==null&&(t.alternate=null,CM(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ih(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ye=null,cn=!1;function si(t,e,n){for(n=n.child;n!==null;)RM(t,e,n),n=n.sibling}function RM(t,e,n){if(wn&&typeof wn.onCommitFiberUnmount=="function")try{wn.onCommitFiberUnmount(Ec,n)}catch{}switch(n.tag){case 26:Te||Ct(n,e),si(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Te&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Te||Ct(n,e),rc(n);var i=Ye,r=cn;cs(n.type)&&(Ye=n.stateNode,cn=!1),si(t,e,n),g1(n.stateNode,n.type,n.memoizedProps),Ye=i,cn=r;break;case 5:Te||Ct(n,e),rc(n);case 6:if(n.tag===6&&rc(n),i=Ye,r=cn,Ye=null,si(t,e,n),Ye=i,cn=r,Ye!==null)if(cn)try{(Ye.nodeType===9?Ye.body:Ye.nodeName==="HTML"?Ye.ownerDocument.body:Ye).removeChild(n.stateNode),xe=!0}catch(s){De(n,e,s)}else try{Ye.removeChild(n.stateNode),xe=!0}catch(s){De(n,e,s)}break;case 18:Ye!==null&&(cn?(t=Ye,uS(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Co(t)):uS(Ye,n.stateNode));break;case 4:i=Ye,r=cn,Ye=n.stateNode.containerInfo,cn=!0,si(t,e,n),Ye=i,cn=r;break;case 0:case 11:case 14:case 15:as(2,n,e),Te||as(4,n,e),si(t,e,n);break;case 1:Te||(Ct(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&xM(n,e,i)),si(t,e,n);break;case 21:si(t,e,n);break;case 22:Te=(i=Te)||n.memoizedState!==null,si(t,e,n),Te=i;break;case 30:Ct(n,e),si(t,e,n);break;case 7:Te||Ct(n,e),si(t,e,n);break;default:si(t,e,n)}}function NM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Co(t)}catch(n){De(e,e.return,n)}}}function DM(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Co(t)}catch(n){De(e,e.return,n)}}function TR(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new j_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new j_),e;default:throw Error(O(435,t.tag))}}function tf(t,e){var n=TR(t);e.forEach(function(i){if(!n.has(i)){n.add(i);var r=UR.bind(null,t,i);i.then(r,r)}})}function jt(t,e,n){var i=e.deletions;if(i!==null)for(var r=0;r<i.length;r++){var s=i[r],a=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(cs(l.type)){Ye=l.stateNode,cn=!1;break e}break;case 5:Ye=l.stateNode,cn=!1;break e;case 3:case 4:Ye=l.stateNode.containerInfo,cn=!0;break e}l=l.return}if(Ye===null)throw Error(O(160));RM(a,o,s),Ye=null,cn=!1,a=s.alternate,a!==null&&(a.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)PM(e,t,n),e=e.sibling}var oi=null;function PM(t,e,n){var i=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(r&4&&(i=t.updateQueue,i=i!==null?i.events:null,i!==null))for(var s=0;s<i.length;s++){var a=i[s];a.ref.impl=a.nextImpl}jt(e,t,n),Kt(t),r&4&&(as(3,t,t.return),Pc(3,t),as(5,t,t.return));break;case 1:jt(e,t,n),Kt(t),r&512&&(Te||i===null||Ct(i,i.return)),r&64&&St&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?e:n.concat(e))));break;case 26:if(s=oi,jt(e,t,n),Kt(t),r&512&&(Te||i===null||Ct(i,i.return)),r&4)if(r=i!==null?i.memoizedState:null,n=t.memoizedState,i===null)if(n===null)if(t.stateNode===null)if(St)t.stateNode=s1(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,n=t.memoizedProps,r=s.ownerDocument||s;t:switch(e){case"title":i=r.getElementsByTagName("title")[0],(!i||i[Cc]||i[Rt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=r.createElement(e),r.head.insertBefore(i,r.querySelector("head > title"))),Ot(i,e,n),i[Rt]=t,Mt(i),e=i;break e;case"link":if(s=xS("link","href",r).get(e+(n.href||""))){for(a=0;a<s.length;a++)if(i=s[a],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(a,1);break t}}i=r.createElement(e),Ot(i,e,n),r.head.appendChild(i);break;case"meta":if(s=xS("meta","content",r).get(e+(n.content||""))){for(a=0;a<s.length;a++)if(i=s[a],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(a,1);break t}}i=r.createElement(e),Ot(i,e,n),r.head.appendChild(i);break;default:throw Error(O(468,e))}i[Rt]=t,Mt(i),e=i}t.stateNode=e}else St||Ng(s,t.type,t.stateNode);else t.stateNode=vS(s,n,t.memoizedProps);else r!==n?(r===null?(e=i.stateNode,e===null||Te||e.parentNode.removeChild(e)):r.count--,n===null?St||Ng(s,t.type,t.stateNode):vS(s,n,t.memoizedProps)):n===null&&t.stateNode!==null&&fm(t,t.memoizedProps,i.memoizedProps);break;case 27:jt(e,t,n),Kt(t),r&512&&(Te||i===null||Ct(i,i.return)),i!==null&&r&4&&fm(t,t.memoizedProps,i.memoizedProps);break;case 5:if(s=Ei,Ei=!1,jt(e,t,n),Ei=s,Kt(t),r&512&&(Te||i===null||Ct(i,i.return)),t.flags&32){e=t.stateNode;try{vo(e,""),xe=!0}catch(u){De(t,t.return,u)}}r&4&&t.stateNode!=null&&(e=t.memoizedProps,fm(t,e,i!==null?i.memoizedProps:e)),r&1024&&(dm=!0);break;case 6:if(jt(e,t,n),Kt(t),r&4){if(t.stateNode===null)throw Error(O(162));e=t.memoizedProps,n=t.stateNode;try{n.nodeValue=e,xe=!0}catch(u){De(t,t.return,u)}}break;case 3:if(xe=!1,Mf=null,s=oi,oi=_c(e.containerInfo),jt(e,t,n),oi=s,Kt(t),r&4&&i!==null&&i.memoizedState.isDehydrated)try{Co(e.containerInfo)}catch(u){De(t,t.return,u)}dm&&(dm=!1,OM(t)),xe=!1;break;case 4:r=Ei,Ei=St,i=t_(),s=oi,oi=_c(t.stateNode.containerInfo),jt(e,t,n),Kt(t),oi=s,xe&&Zl&&(Yf=!0),xe=i,Ei=r;break;case 12:jt(e,t,n),Kt(t);break;case 31:jt(e,t,n),Kt(t),r&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,tf(t,e)));break;case 13:jt(e,t,n),Kt(t),t.child.flags&8192&&t.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(gh=An()),r&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,tf(t,e)));break;case 22:s=t.memoizedState!==null,a=i!==null&&i.memoizedState!==null;var o=St,l=Te,c=Ei;St=o||s,Ei=c||s,Te=l||a,jt(e,t,n),Te=l,Ei=c,St=o,Kt(t),r&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||i===null||a||St||Te||(e=a||Te,n=St,i=Te,St=s||St,Te=e,Br(t,2),St=n,Te=i),!s&&Ei||hg(t,s)),r&4&&(e=t.updateQueue,e!==null&&(n=e.retryQueue,n!==null&&(e.retryQueue=null,tf(t,n))));break;case 19:jt(e,t,n),Kt(t),r&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,tf(t,e)));break;case 30:r&512&&(Te||i===null||Ct(i,i.return)),r=t_(),s=Zl,a=(n&335544064)===n,o=t.memoizedProps,Zl=a&&hr(o.default,o.update)!=="none",jt(e,t,n),Kt(t),a&&i!==null&&xe&&(t.flags|=4),Zl=s,xe=r;break;case 21:break;case 7:r&512&&(Te||i===null||Ct(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=t);default:jt(e,t,n),Kt(t)}}function Kt(t){var e=t.flags;if(e&2){try{for(var n,i=t.return;i!==null;){if(_M(i)){n=i;break}i=i.return}i=null;for(var r=t.return;r!==null;){if(g0(r)){var s=r.stateNode;i===null?i=[s]:i.push(s)}if(m0(r))break;r=r.return}var a=i;if(n==null)throw Error(O(160));switch(n.tag){case 27:var o=n.stateNode,l=hm(t);Xf(t,l,o,a);break;case 5:var c=n.stateNode;n.flags&32&&(vo(c,""),n.flags&=-33);var u=hm(t);Xf(t,u,c,a);break;case 3:case 4:var d=n.stateNode.containerInfo,h=hm(t);ag(t,h,d,a);break;default:throw Error(O(161))}}catch(f){De(t,t.return,f)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function OM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;OM(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,wo=!0,e.reset(),wo=!1),t=t.sibling}}function ka(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)LM(e,t),e=e.sibling;else EM(e,!1)}function LM(t,e){var n=t.alternate;if(n===null)og(t,!1);else switch(t.tag){case 3:if(fg=Ai=!1,Z_(),ka(e,t),!Ai&&!Yf){if(t=Ri,t!==null)for(var i=0;i<t.length;i+=3){n=t[i];var r=t[i+1];o1(n,t[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fg=!0}Ri=null;break;case 5:ka(e,t);break;case 4:i=Ai,Ai=!1,ka(e,t),Ai&&(Yf=!0),Ai=i;break;case 22:t.memoizedState===null&&(n.memoizedState!==null?og(t,!1):ka(e,t));break;case 30:i=Ai,r=Z_(),Ai=!1,ka(e,t),Ai&&(t.flags|=4);var s=t.memoizedProps,a=t.stateNode;e=ar(s,a),a=ar(n.memoizedProps,a);var o=hr(s.default,s.update);o==="none"?e=!1:(s=n.memoizedState,n.memoizedState=null,n=t.child,fn=0,e=y0(t,n,e,a,o,s,!0),fn!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(So(t,t.memoizedProps.onUpdate),Ri=r):r!==null&&(r.push.apply(r,Ri),Ri=r),Ai=(t.flags&32)!==0?!0:i;break;default:ka(e,t)}}function wi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)AM(t,e.alternate,e),e=e.sibling}function Br(t,e){for(t=t.child;t!==null;){var n=t,i=e;switch(n.tag){case 0:case 11:case 14:case 15:as(4,n,n.return),Br(n,i);break;case 1:Ct(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&xM(n,n.return,r),Br(n,i);break;case 27:(i&2)!==0&&g1(n.stateNode,n.type,n.memoizedProps);case 5:Ct(n,n.return),n.tag!==5&&n.tag!==27||rc(n),Br(n,i);break;case 6:rc(n);break;case 26:Ct(n,n.return),r=n.stateNode,n.memoizedState!==null||r===null||Te||r.parentNode.removeChild(r),Br(n,i);break;case 22:n.memoizedState===null&&Br(n,i);break;case 30:Ct(n,n.return),Br(n,i);break;case 7:Ct(n,n.return);default:Br(n,i)}t=t.sibling}}function ai(t,e,n){for(n=(e.subtreeFlags&8772)!==0?n:n&-2,e=e.child;e!==null;){var i=e.alternate,r=t,s=e,a=s.flags,o=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:ai(r,s,n),Pc(4,s);break;case 1:if(ai(r,s,n),i=s,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(u){De(i,i.return,u)}if(i=s,r=i.updateQueue,r!==null){var l=i.stateNode;try{var c=r.shared.hiddenCallbacks;if(c!==null)for(r.shared.hiddenCallbacks=null,r=0;r<c.length;r++)wb(c[r],l)}catch(u){De(i,i.return,u)}}o&&a&64&&vM(s),Ci(s,s.return);break;case 27:(n&2)!==0&&SM(s);case 5:s.tag!==5&&s.tag!==27||q_(s),ai(r,s,n),o&&i===null&&a&4&&sg(s),Ci(s,s.return);break;case 6:q_(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||St||Ng(_c(l.ownerDocument),s.type,l),ai(r,s,n),o&&i===null&&a&4&&sg(s),Ci(s,s.return);break;case 12:ai(r,s,n);break;case 31:ai(r,s,n),o&&a&4&&NM(r,s);break;case 13:ai(r,s,n),o&&a&4&&DM(r,s);break;case 22:s.memoizedState===null&&ai(r,s,n),Ci(s,s.return);break;case 30:ai(r,s,n),Ci(s,s.return);break;case 7:Ci(s,s.return);default:ai(r,s,n)}e=e.sibling}}function v0(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Nc(n))}function x0(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Nc(t))}function Vn(t,e,n,i){var r=(n&335544064)===n;if(e.subtreeFlags&(r?10262:10256))for(e=e.child;e!==null;)IM(t,e,n,i),e=e.sibling;else r&&TM(e)}function IM(t,e,n,i){var r=(n&335544064)===n;r&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&xf(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:Vn(t,e,n,i),s&2048&&Pc(9,e);break;case 1:Vn(t,e,n,i);break;case 3:Vn(t,e,n,i),r&&fg&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&Nc(s)));break;case 12:if(s&2048){Vn(t,e,n,i),s=e.stateNode;try{var a=e.memoizedProps,o=a.id,l=a.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(c){De(e,e.return,c)}}else Vn(t,e,n,i);break;case 31:Vn(t,e,n,i);break;case 13:Vn(t,e,n,i);break;case 23:break;case 22:a=e.stateNode,o=e.alternate,e.memoizedState!==null?(r&&o!==null&&o.memoizedState===null&&xf(o),a._visibility&2?Vn(t,e,n,i):sc(t,e)):(r&&o!==null&&o.memoizedState!==null&&xf(e),a._visibility&2?Vn(t,e,n,i):(a._visibility|=2,Xa(t,e,n,i,(e.subtreeFlags&10256)!==0||!1))),s&2048&&v0(o,e);break;case 24:Vn(t,e,n,i),s&2048&&x0(e.alternate,e);break;case 30:r&&(s=e.alternate,s!==null&&(Ui(s.child,!0),Ui(e.child,!0))),Vn(t,e,n,i);break;default:Vn(t,e,n,i)}}function Xa(t,e,n,i,r){for(r=r&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,a=e,o=n,l=i,c=a.flags;switch(a.tag){case 0:case 11:case 15:Xa(s,a,o,l,r),Pc(8,a);break;case 23:break;case 22:var u=a.stateNode;a.memoizedState!==null?u._visibility&2?Xa(s,a,o,l,r):sc(s,a):(u._visibility|=2,Xa(s,a,o,l,r)),r&&c&2048&&v0(a.alternate,a);break;case 24:Xa(s,a,o,l,r),r&&c&2048&&x0(a.alternate,a);break;default:Xa(s,a,o,l,r)}e=e.sibling}}function sc(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,r=i.flags;switch(i.tag){case 22:sc(n,i),r&2048&&v0(i.alternate,i);break;case 24:sc(n,i),r&2048&&x0(i.alternate,i);break;default:sc(n,i)}e=e.sibling}}var ks=8192;function Vs(t,e,n){if(t.subtreeFlags&ks)for(t=t.child;t!==null;)UM(t,e,n),t=t.sibling}function UM(t,e,n){switch(t.tag){case 26:Vs(t,e,n),t.flags&ks&&(t.memoizedState!==null?C3(n,oi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&SS(n,t)));break;case 5:Vs(t,e,n),t.flags&ks&&(t=t.stateNode,(e&335544128)===e&&SS(n,t));break;case 3:case 4:var i=oi;oi=_c(t.stateNode.containerInfo),Vs(t,e,n),oi=i;break;case 22:t.memoizedState===null&&(i=t.alternate,i!==null&&i.memoizedState!==null?(i=ks,ks=16777216,Vs(t,e,n),ks=i):Vs(t,e,n));break;case 30:if((t.flags&ks)!==0&&(i=t.memoizedProps.name,i!=null&&i!=="auto")){var r=t.stateNode;r.paired=null,Tn===null&&(Tn=new Map),Tn.set(i,r)}Vs(t,e,n);break;default:Vs(t,e,n)}}function BM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Gl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];bt=i,FM(i,t)}BM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)zM(t),t=t.sibling}function zM(t){switch(t.tag){case 0:case 11:case 15:Gl(t),t.flags&2048&&as(9,t,t.return);break;case 3:Gl(t);break;case 12:Gl(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,_f(t)):Gl(t);break;default:Gl(t)}}function _f(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];bt=i,FM(i,t)}BM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:as(8,e,e.return),_f(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,_f(e));break;default:_f(e)}t=t.sibling}}function FM(t,e){for(;bt!==null;){var n=bt;switch(n.tag){case 0:case 11:case 15:as(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Nc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,bt=i;else e:for(n=t;bt!==null;){i=bt;var r=i.sibling,s=i.return;if(CM(i),i===n){bt=null;break e}if(r!==null){r.return=s,bt=r;break e}bt=s}}}var ER={getCacheForType:function(t){var e=Nt(ft),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return Nt(ft).controller.signal}},AR=typeof WeakMap=="function"?WeakMap:Map,Se=0,Ue=null,fe=null,de=0,Re=0,Sn=null,Wr=!1,Oo=!1,_0=!1,ur=0,et=0,os=0,Ks=0,Zf=0,En=0,_o=0,ac=null,un=null,pg=!1,gh=0,VM=0,jf=1/0,Kf=null,Qr=null,Ke=0,ci=null,ra=null,Ii=0,mg=0,gg=null,GM=null,ho=null,po=null,mo=null,oc=0,Sf=null;function Rn(){return(Se&2)!==0&&de!==0?de&-de:$.T!==null?b0():XS()}function HM(){if(En===0)if((de&536870912)===0||oe){var t=Hu;Hu<<=1,(Hu&3932160)===0&&(Hu=262144),En=t}else En=536870912;return t=Lt.current,t!==null&&(t.flags|=32),En}function So(t,e){if(e!=null){var n=t.stateNode,i=n.ref;i===null&&(i=n.ref=c1(ar(t.memoizedProps,n))),po===null&&(po=[]),po.push(e.bind(null,i))}}function dn(t,e,n){(t===Ue&&(Re===2||Re===9)||t.cancelPendingCommit!==null)&&(bo(t,0),Xr(t,de,En,!1)),wc(t,n),((Se&2)===0||t!==Ue)&&(t===Ue&&((Se&2)===0&&(Ks|=n),et===4&&Xr(t,de,En,!1)),zi(t))}function kM(t,e,n){if((Se&6)!==0)throw Error(O(327));var i=!n&&(e&127)===0&&(e&t.expiredLanes)===0||Ac(t,e),r=i?RR(t,e):pm(t,e,!0),s=i;do{if(r===0){Oo&&!i&&Xr(t,e,0,!1);break}else{if(n=t.current.alternate,s&&!wR(n)){r=pm(t,e,!1),s=!1;continue}if(r===2){if(s=e,t.errorRecoveryDisabledLanes&s)var a=0;else a=t.pendingLanes&-536870913,a=a!==0?a:a&536870912?536870912:0;if(a!==0){e=a;e:{var o=t;r=ac;var l=o.current.memoizedState.isDehydrated;if(l&&(bo(o,a).flags|=256),a=pm(o,a,!1),a!==2&&a!==6){if(_0&&!l){o.errorRecoveryDisabledLanes|=s,Ks|=s,r=4;break e}s=un,un=r,s!==null&&(un===null?un=s:un.push.apply(un,s))}r=a}if(s=!1,r!==2)continue}}if(r===1){bo(t,0),Xr(t,e,0,!0);break}e:{switch(i=t,s=r,s){case 0:case 1:throw Error(O(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Xr(i,e,En,!Wr);break e;case 2:un=null;break;case 3:case 5:break;default:throw Error(O(329))}if((e&62914560)===e&&(r=gh+300-An(),10<r)){if(Xr(i,e,En,!Wr),nh(i,0,!0)!==0)break e;Ii=e,i.timeoutHandle=T0(K_.bind(null,i,n,un,Kf,pg,e,En,Ks,_o,Wr,s,"Throttled",-0,0),r);break e}K_(i,n,un,Kf,pg,e,En,Ks,_o,Wr,s,null,-0,0)}}break}while(!0);zi(t)}function K_(t,e,n,i,r,s,a,o,l,c,u,d,h,f){t.timeoutHandle=-1;var p=e.subtreeFlags,y=(s&335544064)===s;if(d=null,(y||p&8192||(p&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Di},Tn=null,UM(e,s,d),y&&(p=d,y=t.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(p.count++,p.waitingForViewTransition=!0,p=Sc.bind(p),y.finished.then(p,p))),p=(s&62914560)===s?gh-An():(s&4194048)===s?VM-An():0,p=R3(d,p),p!==null)){Ii=s,t.cancelPendingCommit=p(J_.bind(null,t,e,s,n,i,r,a,o,l,c,u,d,null,h,f)),Xr(t,s,a,!c);return}J_(t,e,s,n,i,r,a,o,l,c,u,d)}function wR(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Nn(s(),r))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Xr(t,e,n,i){e=VS(t,e),e&=~Zf,e&=~Ks,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var r=e;0<r;){var s=31-Cn(r),a=1<<s;i[s]=-1,r&=~a}n!==0&&HS(t,n,e)}function yh(){return(Se&6)===0?(Oc(0,!1),!1):!0}function S0(){if(fe!==null){if(Re===0)var t=fe.return;else t=fe,nr=ca=null,r0(t),co=null,pc=0,t=fe;for(;t!==null;)yM(t.alternate,t),t=t.return;fe=null}}function bo(t,e){var n=t.timeoutHandle;return n!==-1&&(t.timeoutHandle=-1,jR(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Ii=0,S0(),Ue=t,fe=n=ir(t.current,null),de=e,Re=0,Sn=null,Wr=!1,Oo=Ac(t,e),_0=!1,_o=En=Zf=Ks=os=et=0,un=ac=null,pg=!1,ur=VS(t,e),oh(),n}function WM(t,e){ae=null,$.H=Hf,e===Do||e===uh?(e=M_(),Re=3):e===Kg?(e=M_(),Re=4):Re=e===h0?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Sn=e,fe===null&&(et=1,kf(t,Xn(e,t.current)))}function XM(){var t=Lt.current;return t===null?!0:(de&4194048)===de?Ht===null:(de&62914560)===de||(de&536870912)!==0?t===Ht:!1}function qM(){var t=$.H;return $.H=Hf,t===null?Hf:t}function YM(){var t=$.A;return $.A=ER,t}function $f(){et=4,Wr||(de&4194048)!==de&&Lt.current!==null||(Oo=!0),(os&134217727)===0&&(Ks&134217727)===0||Ue===null||Xr(Ue,de,En,!1)}function pm(t,e,n){var i=Se;Se|=2;var r=qM(),s=YM();(Ue!==t||de!==e)&&(Kf=null,bo(t,e)),e=!1;var a=et;e:do try{if(Re!==0&&fe!==null){var o=fe,l=Sn;switch(Re){case 8:S0(),a=6;break e;case 3:case 2:case 9:case 6:Lt.current===null&&(e=!0);var c=Re;if(Re=0,Sn=null,ro(t,o,l,c),n&&Oo){a=0;break e}break;default:c=Re,Re=0,Sn=null,ro(t,o,l,c)}}CR(),a=et;break}catch(u){WM(t,u)}while(!0);return e&&t.shellSuspendCounter++,nr=ca=null,Se=i,$.H=r,$.A=s,fe===null&&(Ue=null,de=0,oh()),a}function CR(){for(;fe!==null;)ZM(fe)}function RR(t,e){var n=Se;Se|=2;var i=qM(),r=YM();Ue!==t||de!==e?(Kf=null,jf=An()+500,bo(t,e)):Oo=Ac(t,e);e:do try{if(Re!==0&&fe!==null){e=fe;var s=Sn;t:switch(Re){case 1:Re=0,Sn=null,ro(t,e,s,1);break;case 2:case 9:if(b_(s)){Re=0,Sn=null,$_(e);break}e=function(){Re!==2&&Re!==9||Ue!==t||(Re=7),zi(t)},s.then(e,e);break e;case 3:Re=7;break e;case 4:Re=5;break e;case 7:b_(s)?(Re=0,Sn=null,$_(e)):(Re=0,Sn=null,ro(t,e,s,7));break;case 5:var a=null;switch(fe.tag){case 26:a=fe.memoizedState;case 5:case 27:var o=fe;if(a?x1(a):o.stateNode.complete){Re=0,Sn=null;var l=o.sibling;if(l!==null)fe=l;else{var c=o.return;c!==null?(fe=c,vh(c)):fe=null}break t}}Re=0,Sn=null,ro(t,e,s,5);break;case 6:Re=0,Sn=null,ro(t,e,s,6);break;case 8:S0(),et=6;break e;default:throw Error(O(462))}}NR();break}catch(u){WM(t,u)}while(!0);return nr=ca=null,$.H=i,$.A=r,Se=n,fe!==null?0:(Ue=null,de=0,oh(),et)}function NR(){for(;fe!==null&&!Yw();)ZM(fe)}function ZM(t){var e=gM(t.alternate,t,ur);t.memoizedProps=t.pendingProps,e===null?vh(t):fe=e}function $_(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=F_(n,e,e.pendingProps,e.type,void 0,de);break;case 11:e=F_(n,e,e.pendingProps,e.type.render,e.ref,de);break;case 5:r0(e);var i=e;i===Tt&&(oe?(If(i),i.tag===5&&i.stateNode!=null&&(He=i.stateNode)):(If(i),oe=!0));default:yM(n,e),e=fe=vb(e,ur),e=gM(n,e,ur)}t.memoizedProps=t.pendingProps,e===null?vh(t):fe=e}function ro(t,e,n,i){nr=ca=null,r0(e),co=null,pc=0;var r=e.return;try{if(yR(t,r,e,n,de)){et=1,kf(t,Xn(n,t.current)),fe=null;return}}catch(s){if(r!==null)throw fe=r,s;et=1,kf(t,Xn(n,t.current)),fe=null;return}e.flags&32768?(oe||i===1?t=!0:Oo||(de&536870912)!==0?t=!1:(Wr=t=!0,(i===2||i===9||i===3||i===6)&&(i=Lt.current,i!==null&&i.tag===13&&(i.flags|=16384))),jM(e,t)):vh(e)}function vh(t){var e=t;do{if((e.flags&32768)!==0){jM(e,Wr);return}t=e.return;var n=SR(e.alternate,e,ur);if(n!==null){fe=n;return}if(e=e.sibling,e!==null){fe=e;return}fe=e=t}while(e!==null);et===0&&(et=5)}function jM(t,e){do{var n=bR(t.alternate,t);if(n!==null){n.flags&=32767,fe=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){fe=t;return}fe=t=n}while(t!==null);et=6,fe=null}function J_(t,e,n,i,r,s,a,o,l,c,u,d){t.cancelPendingCommit=null;do xh();while(Ke!==0);if((Se&6)!==0)throw Error(O(327));if(e!==null){if(e===t.current)throw Error(O(177));t===Ue&&(fe=Ue=null,de=0),ra=e,ci=t,Ii=n,gg=r,GM=i,DR(t,e,n,a,o,l,d)}}function DR(t,e,n,i,r,s,a){var o=e.lanes|e.childLanes;if(mg=o,o|=Wg,iC(t,n,o,i,r,s),po=null,(n&335544064)===n?(mo=sR(t),i=10262):(mo=null,i=10256),(e.subtreeFlags&i)!==0||(e.flags&i)!==0?(t.callbackNode=null,t.callbackPriority=0,BR(Nf,function(){return _g(),null})):(t.callbackNode=null,t.callbackPriority=0),qf=!1,i=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||i){i=$.T,$.T=null,r=be.p,be.p=2,s=Se,Se|=4;try{MR(t,e,n)}finally{Se=s,be.p=r,$.T=i}}Ke=1,qf?ho=t3(a,t.containerInfo,mo,yg,vg,OR,xg,_g,PR,null,null):(yg(),vg(),xg())}function PR(t){if(Ke!==0){var e=ci.onRecoverableError;e(t,{componentStack:null})}}function OR(){Ke===3&&(Ke=0,LM(ra,ci),Ke=4)}function yg(){if(Ke===1){Ke=0;var t=ci,e=ra,n=Ii,i=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||i){i=$.T,$.T=null;var r=be.p;be.p=2;var s=Se;Se|=4;try{Zl=Yf=!1,PM(e,t,n),n=Tg;var a=ub(t.containerInfo),o=n.focusedElem,l=n.selectionRange;if(a!==o&&o&&o.ownerDocument&&cb(o.ownerDocument.documentElement,o)){if(l!==null&&kg(o)){var c=l.start,u=l.end;if(u===void 0&&(u=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(u,o.value.length);else{var d=o.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var f=h.getSelection(),p=o.textContent.length,y=Math.min(l.start,p),S=l.end===void 0?y:Math.min(l.end,p);!f.extend&&y>S&&(a=S,S=y,y=a);var m=p_(o,y),g=p_(o,S);if(m&&g&&(f.rangeCount!==1||f.anchorNode!==m.node||f.anchorOffset!==m.offset||f.focusNode!==g.node||f.focusOffset!==g.offset)){var v=d.createRange();v.setStart(m.node,m.offset),f.removeAllRanges(),y>S?(f.addRange(v),f.extend(g.node,g.offset)):(v.setEnd(g.node,g.offset),f.addRange(v))}}}}for(d=[],f=o;f=f.parentNode;)f.nodeType===1&&d.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var _=d[o];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}wo=!!Mg,Tg=Mg=null}finally{Se=s,be.p=r,$.T=i}}t.current=e,Ke=2}}function vg(){if(Ke===2){Ke=0;var t=ci,e=ra,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=$.T,$.T=null;var i=be.p;be.p=2;var r=Se;Se|=4;try{AM(t,e.alternate,e)}finally{Se=r,be.p=i,$.T=n}}Ke=3}}function xg(){if(Ke===4||Ke===3){Ke=0;var t=ho;ho=null,Zw();var e=ci,n=ra,i=Ii,r=GM,s=(i&335544064)===i?10262:10256;if((n.subtreeFlags&s)!==0||(n.flags&s)!==0?Ke=5:(Ke=0,ra=ci=null,KM(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(Qr=null),Bg(i),n=n.stateNode,wn&&typeof wn.onCommitFiberRoot=="function")try{wn.onCommitFiberRoot(Ec,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=$.T,s=be.p,be.p=2,$.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var l=r[o];a(l.value,{componentStack:l.stack})}}finally{$.T=n,be.p=s}}if(r=po,a=mo,mo=null,r!==null&&(po=null,a===null&&(a=[]),t!==null))for(l=0;l<r.length;l++)n=(0,r[l])(a),n!==void 0&&t.finished.finally(n);(Ii&3)!==0&&xh(),zi(e),s=e.pendingLanes,(i&261930)!==0&&(s&42)!==0?e===Sf?oc++:(oc=0,Sf=e):(oc=0,Sf=null),Oc(0,!1)}}function KM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Nc(e)))}function xh(){return ho!==null&&(ho.skipTransition(),ho=null),yg(),vg(),xg(),_g()}function _g(){if(Ke!==5)return!1;var t=ci,e=mg;mg=0;var n=Bg(Ii),i=$.T,r=be.p;try{be.p=32>n?32:n,$.T=null,n=gg,gg=null;var s=ci,a=Ii;if(Ke=0,ra=ci=null,Ii=0,(Se&6)!==0)throw Error(O(331));var o=Se;if(Se|=4,zM(s.current),IM(s,s.current,a,n),Se=o,Oc(0,!1),wn&&typeof wn.onPostCommitFiberRoot=="function")try{wn.onPostCommitFiberRoot(Ec,s)}catch{}return!0}finally{be.p=r,$.T=i,KM(t,e)}}function Q_(t,e,n){e=Xn(n,e),e=Qm(t.stateNode,e,2),t=Kr(t,e,2),t!==null&&(wc(t,2),zi(t))}function De(t,e,n){if(t.tag===3)Q_(t,t,n);else for(;e!==null;){if(e.tag===3){Q_(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Qr===null||!Qr.has(i))){t=Xn(n,t),n=fM(2),i=Kr(e,n,2),i!==null&&(hM(n,i,e,t),wc(i,2),zi(i));break}}e=e.return}}function mm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new AR;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(_0=!0,r.add(n),t=LR.bind(null,t,e,n),e.then(t,t))}function LR(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,Ue===t&&(de&n)===n&&((et===4||et===3&&(de&62914560)===de&&300>An()-gh)&&(Se&2)===0?bo(t,0):Zf|=n,_o===de&&(_o=0)),zi(t)}function $M(t,e){e===0&&(e=GS()),t=la(t,e),t!==null&&(wc(t,e),zi(t))}function IR(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),$M(t,n)}function UR(t,e){var n=0;switch(t.tag){case 31:case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(O(314))}i!==null&&i.delete(e),$M(t,n)}function BR(t,e){return Ig(t,e)}var Mo=null,qa=null,Sg=!1,Jf=!1,gm=!1,qr=0;function zi(t){t!==qa&&t.next===null&&(qa===null?Mo=qa=t:qa=qa.next=t),Jf=!0,Sg||(Sg=!0,FR())}function Oc(t,e){if(!gm&&Jf){gm=!0;do for(var n=!1,i=Mo;i!==null;){if(!e)if(t!==0){var r=i.pendingLanes;if(r===0)var s=0;else{var a=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-Cn(42|t)+1)-1,s&=r&~(a&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,eS(i,s))}else s=de,s=nh(i,i===Ue?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(s&3)===0||Ac(i,s)||(n=!0,eS(i,s));i=i.next}while(n);gm=!1}}function zR(){JM()}function JM(){Jf=Sg=!1;var t=0;qr!==0&&ZR()&&(t=qr);for(var e=An(),n=null,i=Mo;i!==null;){var r=i.next,s=QM(i,e);s===0?(i.next=null,n===null?Mo=r:n.next=r,r===null&&(qa=n)):(n=i,(t!==0||(s&3)!==0)&&(Jf=!0)),i=r}Ke!==0&&Ke!==5||Oc(t,!1),qr!==0&&(qr=0)}function QM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var a=31-Cn(s),o=1<<a,l=r[a];l===-1?((o&n)===0||(o&i)!==0)&&(r[a]=nC(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Ue,n=de,n=nh(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i=t.callbackNode,n===0||t===e&&(Re===2||Re===9)||t.cancelPendingCommit!==null)return i!==null&&i!==null&&Zp(i),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||Ac(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&Zp(i),Bg(n)){case 2:case 8:n=zS;break;case 32:n=Nf;break;case 268435456:n=FS;break;default:n=Nf}return i=e1.bind(null,t),n=Ig(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&Zp(i),t.callbackPriority=2,t.callbackNode=null,2}function e1(t,e){if(Ke!==0&&Ke!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(xh()&&t.callbackNode!==n)return null;var i=de;return i=nh(t,t===Ue?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),i===0?null:(kM(t,i,e),QM(t,An()),t.callbackNode!=null&&t.callbackNode===n?e1.bind(null,t):null)}function eS(t,e){if(xh())return null;kM(t,e,!0)}function FR(){KR(function(){(Se&6)!==0?Ig(BS,zR):JM()})}function b0(){if(qr===0){var t=ea;t===0&&(t=Gu,Gu<<=1,(Gu&261888)===0&&(Gu=256)),qr=t}return qr}function tS(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:cf(t)}function VR(t,e,n,i,r){if(e==="submit"&&n&&n.stateNode===r){var s=tS((r[mn]||null).action),a=i.submitter;a&&(e=(e=a[mn]||null)?tS(e.formAction):a.getAttribute("formAction"),e!==null&&(s=e,a=null));var o=new rh("action","action",null,i,r);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(qr!==0){var l=new FormData(r,a);$m(n,{pending:!0,data:l,method:r.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(r,a),$m(n,{pending:!0,data:l,method:r.method,action:s},s,l))},currentTarget:r}]})}}for(nf=0;nf<Vm.length;nf++)rf=Vm[nf],nS=rf.toLowerCase(),iS=rf[0].toUpperCase()+rf.slice(1),ui(nS,"on"+iS);var rf,nS,iS,nf;ui(hb,"onAnimationEnd");ui(db,"onAnimationIteration");ui(pb,"onAnimationStart");ui("dblclick","onDoubleClick");ui("focusin","onFocus");ui("focusout","onBlur");ui($C,"onTransitionRun");ui(JC,"onTransitionStart");ui(QC,"onTransitionCancel");ui(mb,"onTransitionEnd");yo("onMouseEnter",["mouseout","mouseover"]);yo("onMouseLeave",["mouseout","mouseover"]);yo("onPointerEnter",["pointerout","pointerover"]);yo("onPointerLeave",["pointerout","pointerover"]);aa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));aa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));aa("onBeforeInput",["compositionend","keypress","textInput","paste"]);aa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));aa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));aa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),GR=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yc));function t1(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;s=o,r.currentTarget=c;try{s(r)}catch(u){Pf(u)}r.currentTarget=null,s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;s=o,r.currentTarget=c;try{s(r)}catch(u){Pf(u)}r.currentTarget=null,s=l}}}}function ue(t,e){var n=e[$x];n===void 0&&(n=e[$x]=new Set);var i=t+"__bubble";n.has(i)||(n1(e,t,2,!1),n.add(i))}function ym(t,e,n){var i=0;e&&(i|=4),n1(n,t,i,e)}var sf="_reactListening"+Math.random().toString(36).slice(2);function M0(t){if(!t[sf]){t[sf]=!0,YS.forEach(function(n){n!=="selectionchange"&&(GR.has(n)||ym(n,!1,t),ym(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[sf]||(e[sf]=!0,ym("selectionchange",!1,e))}}function n1(t,e,n,i){switch(A1(e)){case 2:var r=O3;break;case 8:r=L3;break;default:r=N0}n=r.bind(null,e,n,t),r=void 0,!Um||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function vm(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&a.stateNode.containerInfo===r)return;a=a.return}for(;o!==null;){if(a=Ws(o),a===null)return;if(l=a.tag,l===5||l===6||l===26||l===27){i=s=a;continue e}o=o.parentNode}}i=i.return}tb(function(){var c=s,u=Fg(n),d=[];e:{var h=gb.get(t);if(h!==void 0){var f=rh,p=t;switch(t){case"keypress":if(ff(n)===0)break e;case"keydown":case"keyup":f=wC;break;case"focusin":p="focus",f=em;break;case"focusout":p="blur",f=em;break;case"beforeblur":case"afterblur":f=em;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=s_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=mC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=PC;break;case hb:case db:case pb:f=vC;break;case mb:f=LC;break;case"scroll":case"scrollend":f=dC;break;case"wheel":f=UC;break;case"copy":case"cut":case"paste":f=_C;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=o_;break;case"submit":f=NC;break;case"toggle":case"beforetoggle":f=zC}var y=(e&4)!==0,S=!y&&(t==="scroll"||t==="scrollend"),m=y?h!==null?h+"Capture":null:h;y=[];for(var g=c,v;g!==null;){var _=g;if(v=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||v===null||m===null||(_=cc(g,m),_!=null&&y.push(vc(g,_,v))),S)break;g=g.return}0<y.length&&(h=new f(h,p,null,n,u),d.push({event:h,listeners:y}))}}if((e&7)===0){e:{if(f=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",f&&n!==Im&&(p=n.relatedTarget||n.fromElement)&&(Ws(p)||p[Ro]))break e;(h||f)&&(p=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,h?(f=n.relatedTarget||n.toElement,h=c,f=f?Ws(f):null,f!==null&&(S=Tc(f),y=f.tag,f!==S||y!==5&&y!==27&&y!==6)&&(f=null)):(h=null,f=c),h!==f&&(y=s_,_="onMouseLeave",m="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(y=o_,_="onPointerLeave",m="onPointerEnter",g="pointer"),S=h==null?p:ql(h),v=f==null?p:ql(f),p=new y(_,g+"leave",h,n,u),p.target=S,p.relatedTarget=v,_=null,Ws(u)===c&&(y=new y(m,g+"enter",f,n,u),y.target=v,y.relatedTarget=S,_=y),S=_,y=h&&f?Mm(h,f,HR):null,h!==null&&rS(d,p,h,y,!1),f!==null&&S!==null&&rS(d,S,f,y,!0)))}e:{if(h=c?ql(c):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var b=f_;else if(u_(h))if(ob)b=ZC;else{b=qC;var A=XC}else f=h.nodeName,!f||f.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&zg(c.elementType)&&(b=f_):b=YC;if(b&&(b=b(t,c))){ab(d,b,n,u);break e}A&&A(t,h,c)}switch(A=c?ql(c):window,t){case"focusin":(u_(A)||A.contentEditable==="true")&&(Ja=A,zm=c,$l=null);break;case"focusout":$l=zm=Ja=null;break;case"mousedown":Fm=!0;break;case"contextmenu":case"mouseup":case"dragend":Fm=!1,m_(d,n,u);break;case"selectionchange":if(KC)break;case"keydown":case"keyup":m_(d,n,u)}var M;if(Hg)e:{switch(t){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else $a?rb(t,n)&&(T="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(ib&&n.locale!=="ko"&&($a||T!=="onCompositionStart"?T==="onCompositionEnd"&&$a&&(M=nb()):(Hr=u,Vg="value"in Hr?Hr.value:Hr.textContent,$a=!0)),A=Qf(c,T),0<A.length&&(T=new a_(T,t,null,n,u),d.push({event:T,listeners:A}),M?T.data=M:(M=sb(n),M!==null&&(T.data=M)))),(M=VC?GC(t,n):HC(t,n))&&(T=Qf(c,"onBeforeInput"),0<T.length&&(A=new a_("onBeforeInput","beforeinput",null,n,u),d.push({event:A,listeners:T}),A.data=M)),VR(d,t,c,n,u)}t1(d,e)})}function vc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Qf(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||s===null||(r=cc(t,n),r!=null&&i.unshift(vc(t,r,s)),r=cc(t,e),r!=null&&i.push(vc(t,r,s))),t.tag===3)return i;t=t.return}return[]}function HR(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function rS(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,r?(c=cc(n,s),c!=null&&a.unshift(vc(n,c,l))):r||(c=cc(n,s),c!=null&&a.push(vc(n,c,l)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var kR=/\r\n?/g,WR=/\u0000|\uFFFD/g;function sS(t){return(typeof t=="string"?t:""+t).replace(kR,`
`).replace(WR,"")}function i1(t,e){return e=sS(e),sS(t)===e}function Ne(t,e,n,i,r,s){switch(n){case"children":if(typeof i=="string")e==="body"||e==="textarea"&&i===""||vo(t,i);else if(typeof i=="number"||typeof i=="bigint")e!=="body"&&vo(t,""+i);else return;break;case"className":Wu(t,"class",i);break;case"tabIndex":Wu(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Wu(t,n,i);break;case"style":eb(t,i,s);return;case"data":if(e!=="object"){Wu(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=cf(i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&Ne(t,e,"name",r.name,r,null),Ne(t,e,"formEncType",r.formEncType,r,null),Ne(t,e,"formMethod",r.formMethod,r,null),Ne(t,e,"formTarget",r.formTarget,r,null)):(Ne(t,e,"encType",r.encType,r,null),Ne(t,e,"method",r.method,r,null),Ne(t,e,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=cf(i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=Di);return;case"onScroll":i!=null&&ue("scroll",t);return;case"onScrollEnd":i!=null&&ue("scrollend",t);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(O(61));if(n=i.__html,n!=null){if(r.children!=null)throw Error(O(60));s?.__html!==n&&(t.innerHTML=n)}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=cf(i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":ue("beforetoggle",t),ue("toggle",t),lf(t,"popover",i);break;case"xlinkActuate":Qi(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Qi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Qi(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Qi(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Qi(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Qi(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Qi(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":lf(t,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=fC.get(n)||n,lf(t,n,i);else return}xe=!0}function bg(t,e,n,i,r,s){switch(n){case"style":eb(t,i,s);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(O(61));if(n=i.__html,n!=null){if(r.children!=null)throw Error(O(60));s?.__html!==n&&(t.innerHTML=n)}}break;case"children":if(typeof i=="string")vo(t,i);else if(typeof i=="number"||typeof i=="bigint")vo(t,""+i);else return;break;case"onScroll":i!=null&&ue("scroll",t);return;case"onScrollEnd":i!=null&&ue("scrollend",t);return;case"onClick":i!=null&&(t.onclick=Di);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ZS.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),s=n.slice(2,r?n.length-7:void 0),e=t[mn]||null,e=e!=null?e[n]:null,typeof e=="function"&&t.removeEventListener(s,e,r),typeof i=="function")){typeof e!="function"&&e!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(s,i,r);break e}xe=!0,n in t?t[n]=i:i===!0?t.setAttribute(n,""):lf(t,n,i)}return}xe=!0}function Ot(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ue("error",t),ue("load",t);var i=!1,r=!1,s;for(s in n)if(n.hasOwnProperty(s)){var a=n[s];if(a!=null)switch(s){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(O(137,e));default:Ne(t,e,s,a,n,null)}}r&&Ne(t,e,"srcSet",n.srcSet,n,null),i&&Ne(t,e,"src",n.src,n,null);return;case"input":ue("invalid",t);var o=s=a=r=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"name":r=u;break;case"type":a=u;break;case"checked":l=u;break;case"defaultChecked":c=u;break;case"value":s=u;break;case"defaultValue":o=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(O(137,e));break;default:Ne(t,e,i,u,n,null)}}$S(t,s,o,l,c,a,r,!1);return;case"select":ue("invalid",t),i=a=s=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":s=o;break;case"defaultValue":a=o;break;case"multiple":i=o;default:Ne(t,e,r,o,n,null)}e=s,n=a,t.multiple=!!i,e!=null?ao(t,!!i,e,!1):n!=null&&ao(t,!!i,n,!0);return;case"textarea":ue("invalid",t),s=r=i=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":i=o;break;case"defaultValue":r=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(O(91));break;default:Ne(t,e,a,o,n,null)}QS(t,i,r,s);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?t.selected=i&&typeof i!="function"&&typeof i!="symbol":Ne(t,e,l,i,n,null));return;case"dialog":ue("beforetoggle",t),ue("toggle",t),ue("cancel",t),ue("close",t);break;case"iframe":case"object":ue("load",t);break;case"video":case"audio":for(i=0;i<yc.length;i++)ue(yc[i],t);break;case"image":ue("error",t),ue("load",t);break;case"details":ue("toggle",t);break;case"embed":case"source":case"link":ue("error",t),ue("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(O(137,e));default:Ne(t,e,c,i,n,null)}return;default:if(zg(e)){for(u in n)n.hasOwnProperty(u)&&(i=n[u],i!==void 0&&bg(t,e,u,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Ne(t,e,o,i,n,null))}var XR={};function qR(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,s=null,a=null,o=null,l=null,c=null,u=null;for(f in n){var d=n[f];if(n.hasOwnProperty(f)&&d!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(f)||Ne(t,e,f,null,i,d)}}for(var h in i){var f=i[h];if(d=n[h],i.hasOwnProperty(h)&&(f!=null||d!=null))switch(h){case"type":f!==d&&(xe=!0),s=f;break;case"name":f!==d&&(xe=!0),r=f;break;case"checked":f!==d&&(xe=!0),c=f;break;case"defaultChecked":f!==d&&(xe=!0),u=f;break;case"value":f!==d&&(xe=!0),a=f;break;case"defaultValue":f!==d&&(xe=!0),o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(O(137,e));break;default:f!==d&&Ne(t,e,h,f,i,d)}}Lm(t,a,o,l,c,u,s,r);return;case"select":f=a=o=h=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":f=l;default:i.hasOwnProperty(s)||Ne(t,e,s,null,i,l)}for(r in i)if(s=i[r],l=n[r],i.hasOwnProperty(r)&&(s!=null||l!=null))switch(r){case"value":s!==l&&(xe=!0),h=s;break;case"defaultValue":s!==l&&(xe=!0),o=s;break;case"multiple":s!==l&&(xe=!0),a=s;default:s!==l&&Ne(t,e,r,s,i,l)}e=o,n=a,i=f,h!=null?ao(t,!!n,h,!1):!!i!=!!n&&(e!=null?ao(t,!!n,e,!0):ao(t,!!n,n?[]:"",!1));return;case"textarea":f=h=null;for(o in n)if(r=n[o],n.hasOwnProperty(o)&&r!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ne(t,e,o,null,i,r)}for(a in i)if(r=i[a],s=n[a],i.hasOwnProperty(a)&&(r!=null||s!=null))switch(a){case"value":r!==s&&(xe=!0),h=r;break;case"defaultValue":r!==s&&(xe=!0),f=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(O(91));break;default:r!==s&&Ne(t,e,a,r,i,s)}JS(t,h,f);return;case"option":for(var p in n)h=n[p],n.hasOwnProperty(p)&&h!=null&&!i.hasOwnProperty(p)&&(p==="selected"?t.selected=!1:Ne(t,e,p,null,i,h));for(l in i)h=i[l],f=n[l],i.hasOwnProperty(l)&&h!==f&&(h!=null||f!=null)&&(l==="selected"?(h!==f&&(xe=!0),t.selected=h&&typeof h!="function"&&typeof h!="symbol"):Ne(t,e,l,h,i,f));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in n)h=n[y],n.hasOwnProperty(y)&&h!=null&&!i.hasOwnProperty(y)&&Ne(t,e,y,null,i,h);for(c in i)if(h=i[c],f=n[c],i.hasOwnProperty(c)&&h!==f&&(h!=null||f!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(O(137,e));break;default:Ne(t,e,c,h,i,f)}return;default:if(zg(e)){for(var S in n)h=n[S],n.hasOwnProperty(S)&&h!==void 0&&!i.hasOwnProperty(S)&&bg(t,e,S,void 0,i,h);for(u in i)h=i[u],f=n[u],!i.hasOwnProperty(u)||h===f||h===void 0&&f===void 0||bg(t,e,u,h,i,f);return}}for(var m in n)h=n[m],n.hasOwnProperty(m)&&h!=null&&!i.hasOwnProperty(m)&&Ne(t,e,m,null,i,h);for(d in i)h=i[d],f=n[d],!i.hasOwnProperty(d)||h===f||h==null&&f==null||Ne(t,e,d,h,i,f)}function aS(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function YR(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var r=n[i],s=r.transferSize,a=r.initiatorType,o=r.duration;if(s&&o&&aS(a)){for(a=0,o=r.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var u=l.transferSize,d=l.initiatorType;u&&aS(d)&&(l=l.responseEnd,a+=u*(l<o?1:(o-c)/(l-c)))}if(--i,e+=8*(s+a)/(r.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Mg=null,Tg=null;function xc(t){return t.nodeType===9?t:t.ownerDocument}function oS(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function r1(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function s1(t,e,n,i){return n=xc(n).createElement(t),n[Rt]=i,n[mn]=e,Ot(n,t,e),Mt(n),n}function Eg(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var xm=null;function ZR(){var t=window.event;return t&&t.type==="popstate"?t===xm?!1:(xm=t,!0):(xm=null,!1)}var T0=typeof setTimeout=="function"?setTimeout:void 0,jR=typeof clearTimeout=="function"?clearTimeout:void 0,lS=typeof Promise=="function"?Promise:void 0,cS=typeof requestAnimationFrame=="function"?requestAnimationFrame:T0,KR=typeof queueMicrotask=="function"?queueMicrotask:typeof lS<"u"?function(t){return lS.resolve(null).then(t).catch($R)}:T0;function $R(t){setTimeout(function(){throw t})}function cs(t){return t==="head"}function uS(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(i===0){t.removeChild(r),Co(e);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Sm(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,Sm(n);for(var s=n.firstChild;s;){var a=s.nextSibling,o=s.nodeName;s[Cc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=a}}else n==="body"&&Sm(t.ownerDocument.body);n=r}while(n);Co(e)}function fS(t,e){var n=t;t=0;do{var i=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=i}while(n)}function a1(t,e,n){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,n!=null&&(t.style.viewTransitionClass=n),n=getComputedStyle(t),n.display==="inline"){if(e=t.getClientRects(),e.length===1)var i=1;else for(var r=i=0;r<e.length;r++){var s=e[r];0<s.width&&0<s.height&&i++}i===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+n.paddingTop,t.marginBottom="-"+n.paddingBottom)}}function o1(t,e){t=t.style,e=e.style;var n=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(n=e.display,t.display=n==null||typeof n=="boolean"?"":n,n=e.margin,n!=null?t.margin=n:(n=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=n==null||typeof n=="boolean"?"":n,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function l1(t,e,n){return n=n.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=n.innerHeight&&t.left<=n.innerWidth}}function Ag(t){var e=t.getBoundingClientRect(),n=getComputedStyle(t);return l1(e,n,t)}function JR(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var n=getComputedStyle(t);return l1(e,n,t)}function QR(t){return t.documentElement.clientHeight}function e3(t){this.addEventListener("load",t),this.addEventListener("error",t)}function t3(t,e,n,i,r,s,a,o,l){var c=e.nodeType===9?e:e.ownerDocument;try{var u=c.startViewTransition({update:function(){var h=c.defaultView,f=h.navigation&&h.navigation.transition,p=c.fonts.status;i();var y=[];if(p==="loaded"&&(QR(c),c.fonts.status==="loading"&&y.push(c.fonts.ready)),p=y.length,t!==null)for(var S=t.suspenseyImages,m=0,g=0;g<S.length;g++){var v=S[g];if(!v.complete){var _=v.getBoundingClientRect();if(0<_.bottom&&0<_.right&&_.top<h.innerHeight&&_.left<h.innerWidth){if(m+=_1(v),m>Tf){y.length=p;break}v=new Promise(e3.bind(v)),y.push(v)}}}if(0<y.length)return h=Promise.race([Promise.all(y),new Promise(function(b){return setTimeout(b,500)})]).then(r,r),(f?Promise.allSettled([f.finished,h]):h).then(s,s);if(r(),f)return f.finished.then(s,s);s()},types:n});c.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),f=0;f<h.length;f++){var p=h[f],y=p.effect,S=y.pseudoElement;if(S!=null&&S.startsWith("::view-transition")){d.push(p),p=y.getKeyframes();for(var m=S=void 0,g=!0,v=0;v<p.length;v++){var _=p[v],b=_.width;if(S===void 0)S=b;else if(S!==b){g=!1;break}if(b=_.height,m===void 0)m=b;else if(m!==b){g=!1;break}delete _.width,delete _.height,_.transform==="none"&&delete _.transform}g&&S!==void 0&&m!==void 0&&(y.setKeyframes(p),g=getComputedStyle(y.target,y.pseudoElement),g.width!==S||g.height!==m)&&(g=p[0],g.width=S,g.height=m,g=p[p.length-1],g.width=S,g.height=m,y.setKeyframes(p))}}a()},function(h){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&l(h)}finally{i(),r(),a()}}),u.finished.finally(function(){for(var h=0;h<d.length;h++)d[h].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),o()}),u}catch{return i(),r(),a(),null}}function Xs(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Xs.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:Be({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Xs.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,n=t.getAnimations({subtree:!0}),i=[],r=0;r<n.length;r++){var s=n[r].effect;s!==null&&s.target===t&&s.pseudoElement===e&&i.push(n[r])}return i};Xs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function c1(t){return{name:t,group:new Xs("group",t),imagePair:new Xs("image-pair",t),old:new Xs("old",t),new:new Xs("new",t)}}function Dn(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Dn.prototype.addEventListener=function(t,e,n){var i=null,r=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(u1(s,t,e,n)===-1){var a=this,o=e;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){a.removeEventListener(t,e,n),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),i!==null&&(r=a.removeEventListener.bind(a,t,e,n),i.addEventListener("abort",r,{once:!0}),r=i.removeEventListener.bind(i,"abort",r)),i=To(n),s.push({type:t,listener:e,optionsOrUseCapture:n,attachedListener:o,cleanup:r}),pn(this._fragmentFiber.child,!1,n3,t,o,i)}this._eventListeners=s}};function n3(t,e,n,i){return vt(t).addEventListener(e,n,i),!1}Dn.prototype.removeEventListener=function(t,e,n){var i=this._eventListeners;if(i!==null&&(e=u1(i,t,e,n),e!==-1)){var r=i[e];n=r.attachedListener;var s=r.cleanup;r=To(r.optionsOrUseCapture),pn(this._fragmentFiber.child,!1,i3,t,n,r),i.splice(e,1),s!==null&&s()}};function i3(t,e,n,i){return vt(t).removeEventListener(e,n,i),!1}function To(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function hS(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function u1(t,e,n,i){if(t.length===0)return-1;i=hS(i);for(var r=0;r<t.length;r++){var s=t[r];if(s.type===e&&s.listener===n&&hS(s.optionsOrUseCapture)===i)return r}return-1}Dn.prototype.dispatchEvent=function(t){var e=sa(this._fragmentFiber);if(e===null)return!0;e=vt(e);var n=this._eventListeners;if(n!==null&&0<n.length||!t.bubbles){var i=e.nodeType===9?e.createComment(""):document.createTextNode("");if(n)for(var r=0;r<n.length;r++){var s=n[r];i.addEventListener(s.type,s.attachedListener,To(s.optionsOrUseCapture))}if(e.appendChild(i),t=i.dispatchEvent(t),n)for(r=0;r<n.length;r++)s=n[r],i.removeEventListener(s.type,s.attachedListener,To(s.optionsOrUseCapture));return e.removeChild(i),t}return e.dispatchEvent(t)};Dn.prototype.focus=function(t){pn(this._fragmentFiber.child,!0,f1,t,void 0,void 0)};function f1(t,e){return t.tag===6?!1:(t=vt(t),m3(t,e))}Dn.prototype.focusLast=function(t){var e=[];pn(this._fragmentFiber.child,!0,E0,e,void 0,void 0);for(var n=e.length-1;0<=n&&!f1(e[n],t);n--);};function E0(t,e){return e.push(t),!1}Dn.prototype.blur=function(){var t=sa(this._fragmentFiber);t!==null&&(t=vt(t),t=xc(t).activeElement,t!==null&&pn(this._fragmentFiber.child,!1,r3,t,void 0,void 0))};function r3(t,e){return t.tag===6?!1:(t=vt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Dn.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),pn(this._fragmentFiber.child,!1,s3,t,void 0,void 0)};function s3(t,e){return t.tag===6||(t=vt(t),e.observe(t)),!1}Dn.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),pn(this._fragmentFiber.child,!1,a3,t,void 0,void 0);for(var n=e=0;n<li.length;n++){var i=li[n];i.fragmentInstance===this&&i.observer===t?t.unobserve(i.instance):li[e++]=i}li.length=e}};function a3(t,e){return t.tag===6||(t=vt(t),e.unobserve(t)),!1}var li=[],_m=!1;function o3(t,e,n){li.push({fragmentInstance:t,observer:e,instance:n}),_m||(_m=!0,g3(function(){_m=!1;var i=li;li=[];for(var r=0;r<i.length;r++){var s=i[r];s.observer.unobserve(s.instance)}}))}Dn.prototype.getClientRects=function(){var t=[];return pn(this._fragmentFiber.child,!1,l3,t,void 0,void 0),t};function l3(t,e){if(t.tag===6){t=t.stateNode;var n=t.ownerDocument.createRange();n.selectNodeContents(t),e.push.apply(e,n.getClientRects())}else t=vt(t),e.push.apply(e,t.getClientRects());return!1}Dn.prototype.getRootNode=function(t){var e=sa(this._fragmentFiber);return e===null?this:vt(e).getRootNode(t)};Dn.prototype.compareDocumentPosition=function(t){var e=sa(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];pn(this._fragmentFiber.child,!1,E0,n,void 0,void 0);var i=vt(e);if(n.length===0){if(n=i,Xx(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(n=e)}e=this._fragmentFiber;var r=i=n.compareDocumentPosition(t);return n===t?r=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=OS(e)[1],n===null?r=Node.DOCUMENT_POSITION_PRECEDING:(t=vt(n).compareDocumentPosition(t),r=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=vt(n[0]),r=vt(n[n.length-1]);var s=Xx(this._fragmentFiber)?e.parentElement:i;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var a=e.compareDocumentPosition(t),o=r.compareDocumentPosition(t),l=a&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&s&&a&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=i&&e===t||s&&r===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&e===t||!s&&r===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:a,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||c3(e,this._fragmentFiber,n[0],n[n.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function c3(t,e,n,i,r){var s=Ws(r);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){n=!0;break e}s=s.return}n=!1}return n}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=r.ownerDocument,r===s||r===s.documentElement||r===s.body;e:{for(s=e,e=sa(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===n)&&(e=Mm(n,s,qx),e===null?e=!1:(pn(e,!0,Fw,s,n),s=Ya,Ya=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===i)&&(e=Mm(i,s,qx),e===null?e=!1:(pn(e,!0,Vw,s,i),s=Ya,bm=Ya=null,e=s!==null)),e):!1}function dS(t,e){var n=t.ownerDocument.createRange();n.selectNodeContents(t),t=n.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Dn.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(O(566));var e=[];pn(this._fragmentFiber.child,!1,E0,e,void 0,void 0);var n=t!==!1;if(e.length===0){var i=OS(this._fragmentFiber);if(i=n?i[1]||i[0]||sa(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){t=vt(i),dS(t,n);return}if(i=vt(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(t);return}i.scrollIntoView(t)}}for(i=n?e.length-1:0;i!==(n?-1:e.length);){var r=e[i];r.tag===6?(r=vt(r),dS(r,n)):vt(r).scrollIntoView(t),i+=n?-1:1}};function u3(t,e){return t=vt(t),h1(t,e),!1}function h1(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function d1(t,e){var n=e._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];t.addEventListener(r.type,r.attachedListener,To(r.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(s){for(var a=0,o=0;o<li.length;o++){var l=li[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(li[a++]=l)}li.length=a,s.observe(t)}),h1(t,e))}function f3(t,e){var n=e._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];t.removeEventListener(r.type,r.attachedListener,To(r.optionsOrUseCapture))}t.nodeType!==3&&(n=e._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?o3(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function wg(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":wg(n),ih(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function h3(t,e,n,i){for(;t.nodeType===1;){var r=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[Cc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==r.rel||t.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||t.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||t.getAttribute("title")!==(r.title==null?null:r.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(r.src==null?null:r.src)||t.getAttribute("type")!==(r.type==null?null:r.type)||t.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=r.name==null?null:""+r.name;if(r.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=Yn(t.nextSibling),t===null)break}return null}function d3(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Yn(t.nextSibling),t===null))return null;return t}function p1(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Yn(t.nextSibling),t===null))return null;return t}function Cg(t){return t.data==="$?"||t.data==="$~"}function A0(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function p3(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var i=function(){e(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),t._reactRetry=i}}function Yn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Rg=null;function pS(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return Yn(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function mS(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function m3(t,e){function n(){i=!0}if(t.ownerDocument.activeElement===t)return!0;var i=!1;try{t.ownerDocument.addEventListener("focus",n,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",n,!0)}return i}function g3(t){cS(function(){cS(function(e){return t(e)})})}function m1(t,e,n){switch(e=xc(n),t){case"html":if(t=e.documentElement,!t)throw Error(O(452));return t;case"head":if(t=e.head,!t)throw Error(O(453));return t;case"body":if(t=e.body,!t)throw Error(O(454));return t;default:throw Error(O(451))}}function g1(t,e,n){for(var i in n){var r=n[i];n.hasOwnProperty(i)&&r!=null&&Ne(t,e,i,null,XR,r)}n.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Di&&(t.onclick=null),ih(t)}function Sm(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ih(t)}var Zn=new Map,gS=new Set;function _c(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var dr=be.d;be.d={f:y3,r:v3,D:x3,C:_3,L:S3,m:b3,X:T3,S:M3,M:E3};function y3(){var t=dr.f(),e=yh();return t||e}function v3(t){var e=No(t);e!==null&&e.tag===5&&e.type==="form"?eM(e):dr.r(t)}var Lo=typeof document>"u"?null:document;function y1(t,e,n){var i=Lo;if(i&&typeof e=="string"&&e){var r=Wn(e);r='link[rel="'+t+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),gS.has(r)||(gS.add(r),t={rel:t,crossOrigin:n,href:e},i.querySelector(r)===null&&(e=i.createElement("link"),Ot(e,"link",t),Mt(e),i.head.appendChild(e)))}}function x3(t){dr.D(t),y1("dns-prefetch",t,null)}function _3(t,e){dr.C(t,e),y1("preconnect",t,e)}function S3(t,e,n){dr.L(t,e,n);var i=Lo;if(i&&t&&e){var r='link[rel="preload"][as="'+Wn(e)+'"]';e==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+Wn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+Wn(n.imageSizes)+'"]')):r+='[href="'+Wn(t)+'"]';var s=r;switch(e){case"style":s=Eo(t);break;case"script":s=Io(t)}if(!(Zn.has(s)||(t=Be({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Zn.set(s,t),i.querySelector(r)!==null||e==="style"&&i.querySelector(Lc(s))||e==="script"&&i.querySelector(Ic(s))))){var a=i.createElement("link");Ot(a,"link",t),e==="style"&&(a[Df]=!0,a.onload=a.onerror=function(){qS(a)}),Mt(a),i.head.appendChild(a)}}}function b3(t,e){dr.m(t,e);var n=Lo;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",r='link[rel="modulepreload"][as="'+Wn(i)+'"][href="'+Wn(t)+'"]',s=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Io(t)}if(!Zn.has(s)&&(t=Be({rel:"modulepreload",href:t},e),Zn.set(s,t),n.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ic(s)))return}i=n.createElement("link"),Ot(i,"link",t),Mt(i),n.head.appendChild(i)}}}function M3(t,e,n){dr.S(t,e,n);var i=Lo;if(i&&t){var r=so(i).hoistableStyles,s=Eo(t);e=e||"default";var a=r.get(s);if(!a){var o={loading:0,preload:null};if(a=i.querySelector(Lc(s)))o.loading=5;else{t=Be({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Zn.get(s))&&w0(t,n);var l=a=i.createElement("link");Mt(l),Ot(l,"link",t),l._p=new Promise(function(c,u){l.onload=c,l.onerror=u}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,bf(a,e,i)}a={type:"stylesheet",instance:a,count:1,state:o},r.set(s,a)}}}function T3(t,e){dr.X(t,e);var n=Lo;if(n&&t){var i=so(n).hoistableScripts,r=Io(t),s=i.get(r);s||(s=n.querySelector(Ic(r)),s||(t=Be({src:t,async:!0},e),(e=Zn.get(r))&&C0(t,e),s=n.createElement("script"),Mt(s),Ot(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(r,s))}}function E3(t,e){dr.M(t,e);var n=Lo;if(n&&t){var i=so(n).hoistableScripts,r=Io(t),s=i.get(r);s||(s=n.querySelector(Ic(r)),s||(t=Be({src:t,async:!0,type:"module"},e),(e=Zn.get(r))&&C0(t,e),s=n.createElement("script"),Mt(s),Ot(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(r,s))}}function yS(t,e,n,i){var r=(r=Yr.current)?_c(r):null;if(!r)throw Error(O(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Eo(n.href),e=so(r).hoistableStyles,i=e.get(n),i||(i={type:"style",instance:null,count:0,state:null},e.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Eo(n.href);var s=so(r).hoistableStyles,a=s.get(t);if(a||(r=r.ownerDocument||r,a={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,a),(s=r.querySelector(Lc(t)))?s._p||(a.instance=s,a.state.loading=5):(s=Zn.get(t),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Zn.set(t,s)),A3(r,t,s,a.state))),e&&i===null)throw Error(O(528,""));return a}if(e&&i!==null)throw Error(O(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(n=Io(n),e=so(r).hoistableScripts,i=e.get(n),i||(i={type:"script",instance:null,count:0,state:null},e.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(O(444,t))}}function Eo(t){return'href="'+Wn(t)+'"'}function Lc(t){return'link[rel="stylesheet"]['+t+"]"}function v1(t){return Be({},t,{"data-precedence":t.precedence,precedence:null})}function A3(t,e,n,i){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Df]!==!0){i.loading=1;return}}else e=t.createElement("link"),e[Df]=!0,e.onload=e.onerror=qS.bind(null,e),Ot(e,"link",n),Mt(e),t.head.appendChild(e);i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2})}function Io(t){return'[src="'+Wn(t)+'"]'}function Ic(t){return"script[async]"+t}function vS(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Wn(n.href)+'"]');if(i)return e.instance=i,Mt(i),i;var r=Be({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),Mt(i),Ot(i,"style",r),bf(i,n.precedence,t),e.instance=i;case"stylesheet":r=Eo(n.href);var s=t.querySelector(Lc(r));if(s)return e.state.loading|=4,e.instance=s,Mt(s),s;i=v1(n),(r=Zn.get(r))&&w0(i,r),s=(t.ownerDocument||t).createElement("link"),Mt(s);var a=s;return a._p=new Promise(function(o,l){a.onload=o,a.onerror=l}),Ot(s,"link",i),e.state.loading|=4,bf(s,n.precedence,t),e.instance=s;case"script":return s=Io(n.src),(r=t.querySelector(Ic(s)))?(e.instance=r,Mt(r),r):(i=n,(r=Zn.get(s))&&(i=Be({},n),C0(i,r)),t=t.ownerDocument||t,r=t.createElement("script"),Mt(r),Ot(r,"link",i),t.head.appendChild(r),e.instance=r);case"void":return null;default:throw Error(O(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(i=e.instance,e.state.loading|=4,bf(i,n.precedence,t));return e.instance}function bf(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,s=r,a=0;a<i.length;a++){var o=i[a];if(o.dataset.precedence===e)s=o;else if(s!==r)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function w0(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function C0(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Mf=null;function xS(t,e,n){if(Mf===null){var i=new Map,r=Mf=new Map;r.set(n,i)}else r=Mf,i=r.get(n),i||(i=new Map,r.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),r=0;r<n.length;r++){var s=n[r];if(!(s[Cc]||s[Rt]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var a=s.getAttribute(e)||"";a=t+a;var o=i.get(a);o?o.push(s):i.set(a,[s])}}return i}function Ng(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function w3(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function _S(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function x1(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function _1(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function SS(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=_1(e),t.suspenseyImages.push(e)),t=N3.bind(t),e.decode().then(t,t))}function C3(t,e,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var r=Eo(i.href),s=e.querySelector(Lc(r));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Sc.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=s,Mt(s);return}s=e.ownerDocument||e,i=v1(i),(r=Zn.get(r))&&w0(i,r),s=s.createElement("link"),Mt(s);var a=s;a._p=new Promise(function(o,l){a.onload=o,a.onerror=l}),Ot(s,"link",i),n.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=Sc.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var Tf=0;function R3(t,e){return t.stylesheets&&t.count===0&&Ef(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var i=setTimeout(function(){if(t.stylesheets&&Ef(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&Tf===0&&(Tf=62500*YR());var r=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ef(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>Tf?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(i),clearTimeout(r)}}:null}function S1(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ef(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Sc(){this.count--,S1(this)}function N3(){this.imgCount--,S1(this)}var eh=null;function Ef(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,eh=new Map,e.forEach(D3,t),eh=null,Sc.call(t))}function D3(t,e){if(!(e.state.loading&4)){var n=eh.get(t);if(n)var i=n.get(null);else{n=new Map,eh.set(t,n);for(var r=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<r.length;s++){var a=r[s];(a.nodeName==="LINK"||a.getAttribute("media")!=="not all")&&(n.set(a.dataset.precedence,a),i=a)}i&&n.set(null,i)}r=e.instance,a=r.getAttribute("data-precedence"),s=n.get(a)||i,s===i&&n.set(null,r),n.set(a,r),this.count++,i=Sc.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),s?s.parentNode.insertBefore(r,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(r,t.firstChild)),e.state.loading|=4}}var Ao={$$typeof:Ni,Provider:null,Consumer:null,_currentValue:qs,_currentValue2:qs,_threadCount:0};function P3(t,e,n,i,r,s,a,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jp(0),this.hiddenUpdates=jp(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=s,this.onRecoverableError=a,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function b1(t,e,n,i,r,s,a,o,l,c,u,d){return t=new P3(t,e,n,a,l,c,u,d,o),e=1,s===!0&&(e|=24),s=hn(3,null,null,e),t.current=s,s.stateNode=t,e=Zg(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:e},$g(s),t}function M1(t){return t?(t=to,t):to}function T1(t,e,n,i,r,s){r=M1(r),i.context===null?i.context=r:i.pendingContext=r,i=jr(e),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=Kr(t,i,e),n!==null&&(dn(n,t,e),Ql(n,t,e))}function bS(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function R0(t,e){bS(t,e),(t=t.alternate)&&bS(t,e)}function E1(t){if(t.tag===13||t.tag===31){var e=la(t,67108864);e!==null&&dn(e,t,67108864),R0(t,67108864)}}function MS(t){if(t.tag===13||t.tag===31){var e=Rn();e=Ug(e);var n=la(t,e);n!==null&&dn(n,t,e),R0(t,e)}}var wo=!0;function O3(t,e,n,i){var r=$.T;$.T=null;var s=be.p;try{be.p=2,N0(t,e,n,i)}finally{be.p=s,$.T=r}}function L3(t,e,n,i){var r=$.T;$.T=null;var s=be.p;try{be.p=8,N0(t,e,n,i)}finally{be.p=s,$.T=r}}function N0(t,e,n,i){if(wo){var r=Dg(i);if(r===null)vm(t,e,i,th,n),TS(t,i);else if(U3(r,t,e,n,i))i.stopPropagation();else if(TS(t,i),e&4&&-1<I3.indexOf(t)){for(;r!==null;){var s=No(r);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var a=Gs(s.pendingLanes);if(a!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;a;){var l=1<<31-Cn(a);o.entanglements[1]|=l,a&=~l}zi(s),(Se&6)===0&&(jf=An()+500,Oc(0,!1))}}break;case 31:case 13:o=la(s,2),o!==null&&dn(o,s,2),yh(),R0(s,2)}if(s=Dg(i),s===null&&vm(t,e,i,th,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else vm(t,e,i,null,n)}}function Dg(t){return t=Fg(t),D0(t)}var th=null;function D0(t){if(th=null,t=Ws(t),t!==null){var e=Tc(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=NS(e),t!==null)return t;t=null}else if(n===31){if(t=DS(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return th=t,null}function A1(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(jw()){case BS:return 2;case zS:return 8;case Nf:case Kw:return 32;case FS:return 268435456;default:return 32}default:return 32}}var Pg=!1,es=null,ts=null,ns=null,bc=new Map,Mc=new Map,Vr=[],I3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function TS(t,e){switch(t){case"focusin":case"focusout":es=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":bc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mc.delete(e.pointerId)}}function Hl(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=No(e),e!==null&&E1(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function U3(t,e,n,i,r){switch(e){case"focusin":return es=Hl(es,t,e,n,i,r),!0;case"dragenter":return ts=Hl(ts,t,e,n,i,r),!0;case"mouseover":return ns=Hl(ns,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return bc.set(s,Hl(bc.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Mc.set(s,Hl(Mc.get(s)||null,t,e,n,i,r)),!0}return!1}function w1(t){var e=Ws(t.target);if(e!==null){var n=Tc(e);if(n!==null){if(e=n.tag,e===13){if(e=NS(n),e!==null){t.blockedOn=e,Kx(t.priority,function(){MS(n)});return}}else if(e===31){if(e=DS(n),e!==null){t.blockedOn=e,Kx(t.priority,function(){MS(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Af(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Dg(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Im=i,n.target.dispatchEvent(i),Im=null}else return e=No(n),e!==null&&E1(e),t.blockedOn=n,!1;e.shift()}return!0}function ES(t,e,n){Af(t)&&n.delete(e)}function B3(){Pg=!1,es!==null&&Af(es)&&(es=null),ts!==null&&Af(ts)&&(ts=null),ns!==null&&Af(ns)&&(ns=null),bc.forEach(ES),Mc.forEach(ES)}function af(t,e){t.blockedOn===e&&(t.blockedOn=null,Pg||(Pg=!0,xt.unstable_scheduleCallback(xt.unstable_NormalPriority,B3)))}var of=null;function AS(t){of!==t&&(of=t,xt.unstable_scheduleCallback(xt.unstable_NormalPriority,function(){of===t&&(of=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],r=t[e+2];if(typeof i!="function"){if(D0(i||n)===null)continue;break}var s=No(n);s!==null&&(t.splice(e,3),e-=3,$m(s,{pending:!0,data:r,method:n.method,action:i},i,r))}}))}function Co(t){function e(l){return af(l,t)}es!==null&&af(es,t),ts!==null&&af(ts,t),ns!==null&&af(ns,t),bc.forEach(e),Mc.forEach(e);for(var n=0;n<Vr.length;n++){var i=Vr[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<Vr.length&&(n=Vr[0],n.blockedOn===null);)w1(n),n.blockedOn===null&&Vr.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var r=n[i],s=n[i+1],a=r[mn]||null;if(typeof s=="function")a||AS(n);else if(a){var o=null;if(s&&s.hasAttribute("formAction")){if(r=s,a=s[mn]||null)o=a.formAction;else if(D0(r)!==null)continue}else o=a.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),AS(n)}}}function C1(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(a){return r=a})},focusReset:"manual",scroll:"manual"})}function e(){r!==null&&(r(),r=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,r=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),r!==null&&(r(),r=null)}}}function P0(t){this._internalRoot=t}_h.prototype.render=P0.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(O(409));var n=e.current,i=Rn();T1(n,i,t,e,null,null)};_h.prototype.unmount=P0.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;T1(t.current,2,null,t,null,null),yh(),e[Ro]=null}};function _h(t){this._internalRoot=t}_h.prototype.unstable_scheduleHydration=function(t){if(t){var e=XS();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Vr.length&&e!==0&&e<Vr[n].priority;n++);Vr.splice(n,0,t),n===0&&w1(t)}};var wS=CS.version;if(wS!=="19.3.1")throw Error(O(527,wS,"19.3.1"));be.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(O(188)):(t=Object.keys(t).join(","),Error(O(268,t)));return t=zw(e),t=t!==null?PS(t):null,t=t===null?null:t.stateNode,t};var z3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(kl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!kl.isDisabled&&kl.supportsFiber))try{Ec=kl.inject(z3),wn=kl}catch{}var kl;Sh.createRoot=function(t,e){if(!RS(t))throw Error(O(299));var n=!1,i="",r=lM,s=cM,a=uM;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(r=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(a=e.onRecoverableError)),e=b1(t,1,!1,null,null,n,i,null,r,s,a,C1),t[Ro]=e.current,M0(t),new P0(e)};Sh.hydrateRoot=function(t,e,n){if(!RS(t))throw Error(O(299));var i=!1,r="",s=lM,a=cM,o=uM,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(a=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),e=b1(t,1,!0,e,n??null,i,r,l,s,a,o,C1),e.context=M1(null),n=e.current,i=Rn(),i=Ug(i),r=jr(i),r.callback=null,Kr(n,r,i),n=i,e.current.lanes=n,wc(e,n),zi(e),t[Ro]=e.current,M0(t),new _h(e)};Sh.version="19.3.1"});var P1=Yt((GU,D1)=>{"use strict";function N1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(N1)}catch(t){console.error(t)}}N1(),D1.exports=R1()});var U1=Yt(ze=>{"use strict";var L0=Symbol.for("react.transitional.element"),I0=Symbol.for("react.portal"),bh=Symbol.for("react.fragment"),Mh=Symbol.for("react.strict_mode"),Th=Symbol.for("react.profiler"),Eh=Symbol.for("react.consumer"),Ah=Symbol.for("react.context"),wh=Symbol.for("react.forward_ref"),Ch=Symbol.for("react.suspense"),Rh=Symbol.for("react.suspense_list"),Nh=Symbol.for("react.memo"),Dh=Symbol.for("react.lazy"),I1=Symbol.for("react.view_transition"),j3=Symbol.for("react.client.reference");function jn(t){if(typeof t=="object"&&t!==null){var e=t.$$typeof;switch(e){case L0:switch(t=t.type,t){case bh:case Th:case Mh:case Ch:case Rh:case I1:return t;default:switch(t=t&&t.$$typeof,t){case Ah:case wh:case Dh:case Nh:return t;case Eh:return t;default:return e}}case I0:return e}}}ze.ContextConsumer=Eh;ze.ContextProvider=Ah;ze.Element=L0;ze.ForwardRef=wh;ze.Fragment=bh;ze.Lazy=Dh;ze.Memo=Nh;ze.Portal=I0;ze.Profiler=Th;ze.StrictMode=Mh;ze.Suspense=Ch;ze.SuspenseList=Rh;ze.isContextConsumer=function(t){return jn(t)===Eh};ze.isContextProvider=function(t){return jn(t)===Ah};ze.isElement=function(t){return typeof t=="object"&&t!==null&&t.$$typeof===L0};ze.isForwardRef=function(t){return jn(t)===wh};ze.isFragment=function(t){return jn(t)===bh};ze.isLazy=function(t){return jn(t)===Dh};ze.isMemo=function(t){return jn(t)===Nh};ze.isPortal=function(t){return jn(t)===I0};ze.isProfiler=function(t){return jn(t)===Th};ze.isStrictMode=function(t){return jn(t)===Mh};ze.isSuspense=function(t){return jn(t)===Ch};ze.isSuspenseList=function(t){return jn(t)===Rh};ze.isValidElementType=function(t){return typeof t=="string"||typeof t=="function"||t===bh||t===Th||t===Mh||t===Ch||t===Rh||t===I1||typeof t=="object"&&t!==null&&(t.$$typeof===Dh||t.$$typeof===Nh||t.$$typeof===Ah||t.$$typeof===Eh||t.$$typeof===wh||t.$$typeof===j3||t.getModuleId!==void 0)};ze.typeOf=jn});var z1=Yt((mB,B1)=>{"use strict";B1.exports=U1()});var _T=Yt(Pe=>{"use strict";var Et=typeof Symbol=="function"&&Symbol.for,K0=Et?Symbol.for("react.element"):60103,$0=Et?Symbol.for("react.portal"):60106,Xh=Et?Symbol.for("react.fragment"):60107,qh=Et?Symbol.for("react.strict_mode"):60108,Yh=Et?Symbol.for("react.profiler"):60114,Zh=Et?Symbol.for("react.provider"):60109,jh=Et?Symbol.for("react.context"):60110,J0=Et?Symbol.for("react.async_mode"):60111,Kh=Et?Symbol.for("react.concurrent_mode"):60111,$h=Et?Symbol.for("react.forward_ref"):60112,Jh=Et?Symbol.for("react.suspense"):60113,K2=Et?Symbol.for("react.suspense_list"):60120,Qh=Et?Symbol.for("react.memo"):60115,ed=Et?Symbol.for("react.lazy"):60116,$2=Et?Symbol.for("react.block"):60121,J2=Et?Symbol.for("react.fundamental"):60117,Q2=Et?Symbol.for("react.responder"):60118,eN=Et?Symbol.for("react.scope"):60119;function On(t){if(typeof t=="object"&&t!==null){var e=t.$$typeof;switch(e){case K0:switch(t=t.type,t){case J0:case Kh:case Xh:case Yh:case qh:case Jh:return t;default:switch(t=t&&t.$$typeof,t){case jh:case $h:case ed:case Qh:case Zh:return t;default:return e}}case $0:return e}}}function xT(t){return On(t)===Kh}Pe.AsyncMode=J0;Pe.ConcurrentMode=Kh;Pe.ContextConsumer=jh;Pe.ContextProvider=Zh;Pe.Element=K0;Pe.ForwardRef=$h;Pe.Fragment=Xh;Pe.Lazy=ed;Pe.Memo=Qh;Pe.Portal=$0;Pe.Profiler=Yh;Pe.StrictMode=qh;Pe.Suspense=Jh;Pe.isAsyncMode=function(t){return xT(t)||On(t)===J0};Pe.isConcurrentMode=xT;Pe.isContextConsumer=function(t){return On(t)===jh};Pe.isContextProvider=function(t){return On(t)===Zh};Pe.isElement=function(t){return typeof t=="object"&&t!==null&&t.$$typeof===K0};Pe.isForwardRef=function(t){return On(t)===$h};Pe.isFragment=function(t){return On(t)===Xh};Pe.isLazy=function(t){return On(t)===ed};Pe.isMemo=function(t){return On(t)===Qh};Pe.isPortal=function(t){return On(t)===$0};Pe.isProfiler=function(t){return On(t)===Yh};Pe.isStrictMode=function(t){return On(t)===qh};Pe.isSuspense=function(t){return On(t)===Jh};Pe.isValidElementType=function(t){return typeof t=="string"||typeof t=="function"||t===Xh||t===Kh||t===Yh||t===qh||t===Jh||t===K2||typeof t=="object"&&t!==null&&(t.$$typeof===ed||t.$$typeof===Qh||t.$$typeof===Zh||t.$$typeof===jh||t.$$typeof===$h||t.$$typeof===J2||t.$$typeof===Q2||t.$$typeof===eN||t.$$typeof===$2)};Pe.typeOf=On});var bT=Yt(($z,ST)=>{"use strict";ST.exports=_T()});var RT=Yt((Jz,CT)=>{"use strict";var Q0=bT(),tN={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},nN={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},iN={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},AT={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},ey={};ey[Q0.ForwardRef]=iN;ey[Q0.Memo]=AT;function MT(t){return Q0.isMemo(t)?AT:ey[t.$$typeof]||tN}var rN=Object.defineProperty,sN=Object.getOwnPropertyNames,TT=Object.getOwnPropertySymbols,aN=Object.getOwnPropertyDescriptor,oN=Object.getPrototypeOf,ET=Object.prototype;function wT(t,e,n){if(typeof e!="string"){if(ET){var i=oN(e);i&&i!==ET&&wT(t,i,n)}var r=sN(e);TT&&(r=r.concat(TT(e)));for(var s=MT(t),a=MT(e),o=0;o<r.length;++o){var l=r[o];if(!nN[l]&&!(n&&n[l])&&!(a&&a[l])&&!(s&&s[l])){var c=aN(e,l);try{rN(t,l,c)}catch{}}}}return t}CT.exports=wT});var YT=Yt(id=>{"use strict";var TN=Symbol.for("react.transitional.element"),EN=Symbol.for("react.fragment");function qT(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var r in e)r!=="key"&&(n[r]=e[r])}else n=e;return e=n.ref,{$$typeof:TN,type:t,key:i,ref:e!==void 0?e:null,props:n}}id.Fragment=EN;id.jsx=qT;id.jsxs=qT});var lt=Yt((qF,ZT)=>{"use strict";ZT.exports=YT()});var Ia=W(se()),ow=W(P1());var du=W(se(),1);function O1(t){var e,n,i="";if(typeof t=="string"||typeof t=="number")i+=t;else if(typeof t=="object")if(Array.isArray(t)){var r=t.length;for(e=0;e<r;e++)t[e]&&(n=O1(t[e]))&&(i&&(i+=" "),i+=n)}else for(n in t)t[n]&&(i&&(i+=" "),i+=n);return i}function F3(){for(var t,e,n=0,i="",r=arguments.length;n<r;n++)(t=arguments[n])&&(e=O1(t))&&(i&&(i+=" "),i+=e);return i}var dt=F3;function pr(t,e,n=!1){let i={...e};for(let r in t)if(Object.prototype.hasOwnProperty.call(t,r)){let s=r;if(s==="components"||s==="slots")i[s]={...t[s],...i[s]};else if(s==="componentsProps"||s==="slotProps"){let a=t[s],o=e[s];if(!o)i[s]=a||{};else if(!a)i[s]=o;else{i[s]={...o};for(let l in a)if(Object.prototype.hasOwnProperty.call(a,l)){let c=l,u=a[c],d=o[c];typeof u=="function"||typeof d=="function"?i[s][c]=(...h)=>pr((typeof u=="function"?u(...h):u)??{},(typeof d=="function"?d(...h):d)??{},n):i[s][c]=pr(u??{},d??{},n)}}}else s==="className"&&n&&e.className!==void 0?i.className=dt(t?.className,e?.className):s==="style"&&n&&e.style?i.style={...t?.style,...e?.style}:i[s]===void 0&&(i[s]=t[s])}return i}function us(t,e,n=void 0){let i={};for(let r in t){let s=t[r],a="",o=!0;for(let l=0;l<s.length;l+=1){let c=s[l];c&&(a+=(o===!0?"":" ")+e(c),o=!1,n&&n[c]&&(a+=" "+n[c]))}i[r]=a}return i}var L1=t=>t,V3=()=>{let t=L1;return{configure(e){t=e},generate(e){return t(e)},reset(){t=L1}}},G3=V3(),O0=G3;function gn(t,...e){let n=new URL(`https://mui.com/production-error/?code=${t}`);return e.forEach(i=>n.searchParams.append("args[]",i)),`Minified MUI error #${t}; visit ${n} for the full message.`}function Uo(t){if(typeof t!="string")throw new Error(gn(7));return t.charAt(0).toUpperCase()+t.slice(1)}var fs=Uo;function fi(t,e){let n=Array.isArray(e),i=Array.isArray(t);return q3(e)?e:Y3(t)?Bo(e):n&&i?W3(t,e):n!==i?Bo(e):Z3(t,e)}function H3(t){let e=0,n=t.length,i=new Array(n);for(e=0;e<n;e+=1)i[e]=Bo(t[e]);return i}function k3(t){let e={};for(let n in t)n==="__proto__"||n==="constructor"||n==="prototype"||(e[n]=Bo(t[n]));return e}function W3(t,e){let n=t.length;for(let i=0;i<e.length;i+=1)t[n+i]=Bo(e[i]);return t}function X3(t){return typeof t=="object"&&t!==null&&!(t instanceof RegExp)&&!(t instanceof Date)}function q3(t){return typeof t!="object"||t===null}function Y3(t){return typeof t!="object"||t===null||t instanceof RegExp||t instanceof Date}function Bo(t){return X3(t)?Array.isArray(t)?H3(t):k3(t):t}function Z3(t,e){for(let n in e)n==="__proto__"||n==="constructor"||n==="prototype"||(n in t?t[n]=fi(t[n],e[n]):t[n]=Bo(e[n]));return t}function zo(t){if(t==null)return!0;for(let e in t)return!1;return!0}var U0=W(se(),1),B0=W(z1(),1);function hi(t){if(typeof t!="object"||t===null)return!1;let e=Object.getPrototypeOf(t);return(e===null||e===Object.prototype||Object.getPrototypeOf(e)===null)&&!(Symbol.toStringTag in t)&&!(Symbol.iterator in t)}function F1(t){if(U0.isValidElement(t)||(0,B0.isValidElementType)(t)||!hi(t))return t;let e={};return Object.keys(t).forEach(n=>{e[n]=F1(t[n])}),e}function Ze(t,e,n={clone:!0}){let i=n.clone?{...t}:t;return hi(t)&&hi(e)&&Object.keys(e).forEach(r=>{U0.isValidElement(e[r])||(0,B0.isValidElementType)(e[r])?i[r]=e[r]:hi(e[r])&&Object.prototype.hasOwnProperty.call(t,r)&&hi(t[r])?i[r]=Ze(t[r],e[r],n):n.clone?i[r]=hi(e[r])?F1(e[r]):e[r]:i[r]=e[r]}),i}var V1=/min-width:\s*([0-9.]+)/;function Ph(t,e){if(!t.containerQueries||!K3(e))return e;let n=[];for(let r in e)r.startsWith("@container")&&n.push(r);n.sort((r,s)=>+(r.match(V1)?.[1]||0)-+(s.match(V1)?.[1]||0));let i=e;for(let r=0;r<n.length;r+=1){let s=n[r],a=i[s];delete i[s],i[s]=a}return i}function K3(t){for(let e in t)if(e.startsWith("@container"))return!0;return!1}function Oh(t,e){return e==="@"||e.startsWith("@")&&(t.some(n=>e.startsWith(`@${n}`))||!!e.match(/^@\d/))}function z0(t,e){let n=e.match(/^@([^/]+)?\/?(.+)?$/);if(!n)return null;let[,i,r]=n,s=Number.isNaN(+i)?i||0:+i;return t.containerQueries(r).up(s)}function Lh(t){let e=(r,s)=>r.replace("@media",s?`@container ${s}`:"@container");function n(r,s){r.up=(...a)=>e(t.breakpoints.up(...a),s),r.down=(...a)=>e(t.breakpoints.down(...a),s),r.between=(...a)=>e(t.breakpoints.between(...a),s),r.only=(...a)=>e(t.breakpoints.only(...a),s),r.not=(...a)=>{let o=e(t.breakpoints.not(...a),s);return o.includes("not all and")?o.replace("not all and ","").replace("min-width:","width<").replace("max-width:","width>").replace(") and (",") or ("):o}}let i=r=>{let s={};return n(s,r),s};return n(i),{...t,containerQueries:i}}var $3=t=>{let e=Object.keys(t).map(n=>({key:n,val:t[n]}))||[];return e.sort((n,i)=>n.val-i.val),e.reduce((n,i)=>({...n,[i.key]:i.val}),{})};function Uc(t){let{values:e={xs:0,sm:600,md:900,lg:1200,xl:1536},unit:n="px",step:i=5,...r}=t,s=$3(e),a=Object.keys(s);function o(f){let p=typeof e[f]=="number"?e[f]:f;return typeof p=="string"&&Number.isNaN(Number(p))?`@media (min-width:${p})`:`@media (min-width:${p}${n})`}function l(f){return`@media (max-width:${(typeof e[f]=="number"?e[f]:f)-i/100}${n})`}function c(f,p){let y=a.indexOf(p);return`@media (min-width:${typeof e[f]=="number"?e[f]:f}${n}) and (max-width:${(y!==-1&&typeof e[a[y]]=="number"?e[a[y]]:p)-i/100}${n})`}function u(f){return a.indexOf(f)+1<a.length?c(f,a[a.indexOf(f)+1]):o(f)}function d(f){let p=a.indexOf(f);return p===0?o(a[1]):p===a.length-1?l(a[p]):c(f,a[a.indexOf(f)+1]).replace("@media","@media not all and")}let h=[];for(let f=0;f<a.length;f+=1)h.push(o(a[f]));return{keys:a,values:s,up:o,down:l,between:c,only:u,not:d,unit:n,internal_mediaKeys:h,...r}}var J3={},zc={xs:0,sm:600,md:900,lg:1200,xl:1536},Bc=Uc({values:zc}),Q3={containerQueries:t=>({up:e=>{let n=typeof e=="number"?e:zc[e]||e;return typeof n=="number"&&(n=`${n}px`),t?`@container ${t} (min-width:${n})`:`@container (min-width:${n})`}})};function Fi(t,e,n){let i={};return Fo(i,t.theme,e,(r,s,a)=>{let o=n(s,a);r?i[r]=o:fi(i,o)})}function Fo(t,e,n,i){if(e??=J3,Array.isArray(n)){let r=e.breakpoints??Bc;for(let s=0;s<n.length;s+=1)F0(t,r.up(r.keys[s]),n[s],void 0,i);return t}if(typeof n=="object"){let r=e.breakpoints??Bc,s=r.values??zc;for(let a in n)if(Oh(r.keys,a)){let o=z0(e.containerQueries?e:Q3,a);o&&F0(t,o,n[a],a,i)}else if(a in s){let o=r.up(a);F0(t,o,n[a],a,i)}else{let o=a;t[o]=n[o]}return t}return i(void 0,n),t}function F0(t,e,n,i,r){t[e]??={},r(e,n,i)}function G1(t=Bc){let{internal_mediaKeys:e}=t,n={};for(let i=0;i<e.length;i+=1)n[e[i]]={};return n}function V0(t,e){let n=t.internal_mediaKeys;for(let i=0;i<n.length;i+=1){let r=n[i];zo(e[r])&&delete e[r]}return e}function H1(t,e){if(Array.isArray(e))return!0;if(typeof e=="object"&&e!==null){for(let i=0;i<t.keys.length;i+=1)if(t.keys[i]in e)return!0;let n=Object.keys(e);for(let i=0;i<n.length;i+=1)if(Oh(t.keys,n[i]))return!0}return!1}function G0(t,e,n,i){let r;return typeof t=="function"?r=t(n):Array.isArray(t)?r=t[n]||n:typeof n=="string"?r=Vo(t,n,!0,i)||n:r=n,e&&(r=e(r,n,t)),r}function Vo(t,e,n=!0,i=void 0){if(!t||!e)return null;let r=e.split(".");if(t.vars&&n){let s=k1(t.vars,r,i);if(s!=null)return s}return k1(t,r,i)}function k1(t,e,n=void 0){let i,r=t,s=0;for(;s<e.length;){if(r==null)return r;i=r,r=r[e[s]],s+=1}if(n&&r===void 0){let a=e[e.length-1],o=`${n}${a==="default"?"":Uo(a)}`;return i?.[o]}return r}function Fe(t){let{prop:e,cssProperty:n=t.prop,themeKey:i,transform:r}=t,s=a=>{if(a[e]==null)return null;let o=a[e],l=a.theme,c=Vo(l,i)||{};return Fi(a,o,d=>{let h=G0(c,r,d,e);return n===!1?h:{[n]:h}})};return s.propTypes={},s.filterProps=[e],s}var e2={internal_cache:{}},Ih={m:"margin",p:"padding"},W1={t:"Top",r:"Right",b:"Bottom",l:"Left",x:["Left","Right"],y:["Top","Bottom"]},X1={marginX:"mx",marginY:"my",paddingX:"px",paddingY:"py"},Fc={};for(let t in Ih)Fc[t]=[Ih[t]];for(let t in Ih)for(let e in W1){let n=Ih[t],i=W1[e],r=Array.isArray(i)?i.map(s=>n+s):[n+i];Fc[t+e]=r}for(let t in X1)Fc[t]=Fc[X1[t]];var H0=new Set(["m","mt","mr","mb","ml","mx","my","margin","marginTop","marginRight","marginBottom","marginLeft","marginX","marginY","marginInline","marginInlineStart","marginInlineEnd","marginBlock","marginBlockStart","marginBlockEnd"]),k0=new Set(["p","pt","pr","pb","pl","px","py","padding","paddingTop","paddingRight","paddingBottom","paddingLeft","paddingX","paddingY","paddingInline","paddingInlineStart","paddingInlineEnd","paddingBlock","paddingBlockStart","paddingBlockEnd"]),Z1=new Set([...H0,...k0]);function t2(t,e,n,i){let r=Vo(t,e,!0)??n;return typeof r=="number"||typeof r=="string"?s=>typeof s=="string"?s:typeof r=="string"?r.startsWith("var(")&&s===0?0:r.startsWith("var(")&&s===1?r:`calc(${s} * ${r})`:r*s:Array.isArray(r)?s=>{if(typeof s=="string")return s;let a=Math.abs(s),o=r[a];return s>=0?o:typeof o=="number"?-o:typeof o=="string"&&o.startsWith("var(")?`calc(-1 * ${o})`:`-${o}`}:typeof r=="function"?r:()=>{}}var q1=new WeakMap;function n2(t,e){return typeof t=="function"&&!!t.keys&&e!==t}function ua(t,e,n,i){let r=t2(t,e,n,i),s=t?.[e];if(n2(s,r)){let a=q1.get(t);if((!a||a.scale!==s)&&(a={scale:s,byProp:{}},q1.set(t,a)),!a.byProp[i]){let o=l=>typeof l=="string"&&s.keys.has(l)?s(l):r(l);o.keys=s.keys,a.byProp[i]=o}return a.byProp[i]}return r}function Vc(t){return ua(t,"spacing",8,"spacing")}function fa(t,e){return e==null?e:typeof e=="string"?t.keys?.has(e)?t(e):e:t(e)}var Y1=[""];function W0(t,e){let n=t.theme??e2,i=n?.internal_cache?.unarySpacing??Vc(n),r={};for(let s in t){if(!e.has(s))continue;let a=Fc[s]??(Y1[0]=s,Y1),o=t[s];Fo(r,t.theme,o,(l,c)=>{let u=l?r[l]:r;for(let d=0;d<a.length;d+=1)u[a[d]]=fa(i,c)})}return r}function X0(t){return W0(t,H0)}X0.propTypes={};X0.filterProps=H0;var st=X0;function q0(t){return W0(t,k0)}q0.propTypes={};q0.filterProps=k0;var at=q0;function j1(t){return W0(t,Z1)}j1.propTypes={};j1.filterProps=Z1;function i2(...t){let e=t.reduce((i,r)=>(r.filterProps.forEach(s=>{i[s]=r}),i),{}),n=i=>{let r={};for(let s in i)e[s]&&fi(r,e[s](i));return r};return n.propTypes={},n.filterProps=t.reduce((i,r)=>i.concat(r.filterProps),[]),n}var mr=i2;function Pn(t){return typeof t!="number"?t:`${t}px solid`}function Kn(t,e){return Fe({prop:t,themeKey:"borders",transform:e})}var r2=Kn("border",Pn),s2=Kn("borderTop",Pn),a2=Kn("borderRight",Pn),o2=Kn("borderBottom",Pn),l2=Kn("borderLeft",Pn),c2=Kn("borderColor"),u2=Kn("borderTopColor"),f2=Kn("borderRightColor"),h2=Kn("borderBottomColor"),d2=Kn("borderLeftColor"),p2=Kn("outline",Pn),m2=Kn("outlineColor"),Gc=t=>{if(t.borderRadius!==void 0&&t.borderRadius!==null){let e=ua(t.theme,"shape.borderRadius",4,"borderRadius"),n=i=>({borderRadius:fa(e,i)});return Fi(t,t.borderRadius,n)}return null};Gc.propTypes={};Gc.filterProps=["borderRadius"];var YB=mr(r2,s2,a2,o2,l2,c2,u2,f2,h2,d2,Gc,p2,m2);var Hc=t=>{if(t.gap!==void 0&&t.gap!==null){let e=ua(t.theme,"spacing",8,"gap"),n=i=>({gap:fa(e,i)});return Fi(t,t.gap,n)}return null};Hc.propTypes={};Hc.filterProps=["gap"];var kc=t=>{if(t.columnGap!==void 0&&t.columnGap!==null){let e=ua(t.theme,"spacing",8,"columnGap"),n=i=>({columnGap:fa(e,i)});return Fi(t,t.columnGap,n)}return null};kc.propTypes={};kc.filterProps=["columnGap"];var Wc=t=>{if(t.rowGap!==void 0&&t.rowGap!==null){let e=ua(t.theme,"spacing",8,"rowGap"),n=i=>({rowGap:fa(e,i)});return Fi(t,t.rowGap,n)}return null};Wc.propTypes={};Wc.filterProps=["rowGap"];var g2=Fe({prop:"gridColumn"}),y2=Fe({prop:"gridRow"}),v2=Fe({prop:"gridAutoFlow"}),x2=Fe({prop:"gridAutoColumns"}),_2=Fe({prop:"gridAutoRows"}),S2=Fe({prop:"gridTemplateColumns"}),b2=Fe({prop:"gridTemplateRows"}),M2=Fe({prop:"gridTemplateAreas"}),T2=Fe({prop:"gridArea"}),QB=mr(Hc,kc,Wc,g2,y2,v2,x2,_2,S2,b2,M2,T2);function ha(t,e){return e==="grey"?e:t}var E2=Fe({prop:"color",themeKey:"palette",transform:ha}),A2=Fe({prop:"bgcolor",cssProperty:"backgroundColor",themeKey:"palette",transform:ha}),w2=Fe({prop:"backgroundColor",themeKey:"palette",transform:ha}),iz=mr(E2,A2,w2);var C2=zc;function yn(t){return t<=1&&t!==0?`${t*100}%`:t}var R2=Fe({prop:"width",transform:yn}),Uh=t=>{if(t.maxWidth!==void 0&&t.maxWidth!==null){let e=n=>{let i=t.theme?.breakpoints?.values?.[n]||C2[n];return i?t.theme?.breakpoints?.unit!=="px"?{maxWidth:`${i}${t.theme.breakpoints.unit}`}:{maxWidth:i}:{maxWidth:yn(n)}};return Fi(t,t.maxWidth,e)}return null};Uh.filterProps=["maxWidth"];var N2=Fe({prop:"minWidth",transform:yn}),D2=Fe({prop:"height",transform:yn}),P2=Fe({prop:"maxHeight",transform:yn}),O2=Fe({prop:"minHeight",transform:yn}),cz=Fe({prop:"size",cssProperty:"width",transform:yn}),uz=Fe({prop:"size",cssProperty:"height",transform:yn}),L2=Fe({prop:"boxSizing"}),fz=mr(R2,Uh,N2,D2,P2,O2,L2);var I2={border:{themeKey:"borders",transform:Pn},borderTop:{themeKey:"borders",transform:Pn},borderRight:{themeKey:"borders",transform:Pn},borderBottom:{themeKey:"borders",transform:Pn},borderLeft:{themeKey:"borders",transform:Pn},borderColor:{themeKey:"palette"},borderTopColor:{themeKey:"palette"},borderRightColor:{themeKey:"palette"},borderBottomColor:{themeKey:"palette"},borderLeftColor:{themeKey:"palette"},outline:{themeKey:"borders",transform:Pn},outlineColor:{themeKey:"palette"},borderRadius:{themeKey:"shape.borderRadius",style:Gc},color:{themeKey:"palette",transform:ha},bgcolor:{themeKey:"palette",cssProperty:"backgroundColor",transform:ha},backgroundColor:{themeKey:"palette",transform:ha},p:{style:at},pt:{style:at},pr:{style:at},pb:{style:at},pl:{style:at},px:{style:at},py:{style:at},padding:{style:at},paddingTop:{style:at},paddingRight:{style:at},paddingBottom:{style:at},paddingLeft:{style:at},paddingX:{style:at},paddingY:{style:at},paddingInline:{style:at},paddingInlineStart:{style:at},paddingInlineEnd:{style:at},paddingBlock:{style:at},paddingBlockStart:{style:at},paddingBlockEnd:{style:at},m:{style:st},mt:{style:st},mr:{style:st},mb:{style:st},ml:{style:st},mx:{style:st},my:{style:st},margin:{style:st},marginTop:{style:st},marginRight:{style:st},marginBottom:{style:st},marginLeft:{style:st},marginX:{style:st},marginY:{style:st},marginInline:{style:st},marginInlineStart:{style:st},marginInlineEnd:{style:st},marginBlock:{style:st},marginBlockStart:{style:st},marginBlockEnd:{style:st},displayPrint:{cssProperty:!1,transform:t=>({"@media print":{display:t}})},display:{},overflow:{},textOverflow:{},visibility:{},whiteSpace:{},flexBasis:{},flexDirection:{},flexWrap:{},justifyContent:{},alignItems:{},alignContent:{},order:{},flex:{},flexGrow:{},flexShrink:{},alignSelf:{},justifyItems:{},justifySelf:{},gap:{style:Hc},rowGap:{style:Wc},columnGap:{style:kc},gridColumn:{},gridRow:{},gridAutoFlow:{},gridAutoColumns:{},gridAutoRows:{},gridTemplateColumns:{},gridTemplateRows:{},gridTemplateAreas:{},gridArea:{},position:{},zIndex:{themeKey:"zIndex"},top:{},right:{},bottom:{},left:{},boxShadow:{themeKey:"shadows"},width:{transform:yn},maxWidth:{style:Uh},minWidth:{transform:yn},height:{transform:yn},maxHeight:{transform:yn},minHeight:{transform:yn},boxSizing:{},font:{themeKey:"font"},fontFamily:{themeKey:"typography"},fontSize:{themeKey:"typography"},fontStyle:{themeKey:"typography"},fontWeight:{themeKey:"typography"},letterSpacing:{},textTransform:{},lineHeight:{},textAlign:{},typography:{cssProperty:!1,themeKey:"typography"}},gr=I2;var U2={};function B2(){function t(e){if(!e.sx)return null;let{sx:n,theme:i=U2,nested:r}=e,s=i.unstable_sxConfig??gr,a={sx:null,theme:i,nested:!0};function o(l){let c=l;if(typeof l=="function")c=l(i);else if(typeof l!="object")return l;if(!c)return null;let u=i.breakpoints??Bc,d=G1(u);for(let h in c){let f=z2(c[h],i);if(f!=null){if(typeof f!="object"){K1(d,h,f,i,s);continue}if(s[h]){K1(d,h,f,i,s);continue}H1(u,f)?Fo(d,e.theme,f,(p,y)=>{d[p][h]=y}):(a.sx=f,d[h]=t(a))}}return!r&&i.modularCssLayers?{"@layer sx":Ph(i,V0(u,d))}:Ph(i,V0(u,d))}return Array.isArray(n)?n.map(o):o(n)}return t.filterProps=["sx"],t}var di=B2();function K1(t,e,n,i,r){let s=r[e];if(!s){t[e]=n;return}if(n==null)return;let{themeKey:a}=s;if(a==="typography"&&n==="inherit"){t[e]=n;return}let{style:o}=s;if(o){fi(t,o({[e]:n,theme:i}));return}let{cssProperty:l=e,transform:c}=s,u=Vo(i,a);Fo(t,i,n,(d,h)=>{let f=G0(u,c,h,e);l===!1?d?fi(t[d],f):fi(t,f):d?t[d][l]=f:t[l]=f})}function z2(t,e){return typeof t=="function"?t(e):t}var eP=W(se(),1);function Xc(){return Xc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)({}).hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},Xc.apply(null,arguments)}var Jn=W(se()),eu=W(se());var F2=!1;function V2(t){if(t.sheet)return t.sheet;for(var e=0;e<document.styleSheets.length;e++)if(document.styleSheets[e].ownerNode===t)return document.styleSheets[e]}function G2(t){var e=document.createElement("style");return e.setAttribute("data-emotion",t.key),t.nonce!==void 0&&e.setAttribute("nonce",t.nonce),e.appendChild(document.createTextNode("")),e.setAttribute("data-s",""),e}var $1=(function(){function t(n){var i=this;this._insertTag=function(r){var s;i.tags.length===0?i.insertionPoint?s=i.insertionPoint.nextSibling:i.prepend?s=i.container.firstChild:s=i.before:s=i.tags[i.tags.length-1].nextSibling,i.container.insertBefore(r,s),i.tags.push(r)},this.isSpeedy=n.speedy===void 0?!F2:n.speedy,this.tags=[],this.ctr=0,this.nonce=n.nonce,this.key=n.key,this.container=n.container,this.prepend=n.prepend,this.insertionPoint=n.insertionPoint,this.before=null}var e=t.prototype;return e.hydrate=function(i){i.forEach(this._insertTag)},e.insert=function(i){this.ctr%(this.isSpeedy?65e3:1)===0&&this._insertTag(G2(this));var r=this.tags[this.tags.length-1];if(this.isSpeedy){var s=V2(r);try{s.insertRule(i,s.cssRules.length)}catch{}}else r.appendChild(document.createTextNode(i));this.ctr++},e.flush=function(){this.tags.forEach(function(i){var r;return(r=i.parentNode)==null?void 0:r.removeChild(i)}),this.tags=[],this.ctr=0},t})();var It="-ms-",qc="-moz-",_e="-webkit-",Bh="comm",Go="rule",Ho="decl";var J1="@import";var zh="@keyframes";var Q1="@layer";var eT=Math.abs,da=String.fromCharCode,tT=Object.assign;function nT(t,e){return ot(t,0)^45?(((e<<2^ot(t,0))<<2^ot(t,1))<<2^ot(t,2))<<2^ot(t,3):0}function Fh(t){return t.trim()}function Y0(t,e){return(t=e.exec(t))?t[0]:t}function ge(t,e,n){return t.replace(e,n)}function Yc(t,e){return t.indexOf(e)}function ot(t,e){return t.charCodeAt(e)|0}function hs(t,e,n){return t.slice(e,n)}function Qt(t){return t.length}function ko(t){return t.length}function Wo(t,e){return e.push(t),t}function Z0(t,e){return t.map(e).join("")}var Vh=1,Xo=1,iT=0,en=0,pt=0,Yo="";function Zc(t,e,n,i,r,s,a){return{value:t,root:e,parent:n,type:i,props:r,children:s,line:Vh,column:Xo,length:a,return:""}}function Zo(t,e){return tT(Zc("",null,null,"",null,null,0),t,{length:-t.length},e)}function rT(){return pt}function sT(){return pt=en>0?ot(Yo,--en):0,Xo--,pt===10&&(Xo=1,Vh--),pt}function tn(){return pt=en<iT?ot(Yo,en++):0,Xo++,pt===10&&(Xo=1,Vh++),pt}function $n(){return ot(Yo,en)}function jc(){return en}function jo(t,e){return hs(Yo,t,e)}function qo(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Gh(t){return Vh=Xo=1,iT=Qt(Yo=t),en=0,[]}function Hh(t){return Yo="",t}function Ko(t){return Fh(jo(en-1,j0(t===91?t+2:t===40?t+1:t)))}function aT(t){for(;(pt=$n())&&pt<33;)tn();return qo(t)>2||qo(pt)>3?"":" "}function oT(t,e){for(;--e&&tn()&&!(pt<48||pt>102||pt>57&&pt<65||pt>70&&pt<97););return jo(t,jc()+(e<6&&$n()==32&&tn()==32))}function j0(t){for(;tn();)switch(pt){case t:return en;case 34:case 39:t!==34&&t!==39&&j0(pt);break;case 40:t===41&&j0(t);break;case 92:tn();break}return en}function lT(t,e){for(;tn()&&t+pt!==57;)if(t+pt===84&&$n()===47)break;return"/*"+jo(e,en-1)+"*"+da(t===47?t:tn())}function cT(t){for(;!qo($n());)tn();return jo(t,en)}function hT(t){return Hh(kh("",null,null,null,[""],t=Gh(t),0,[0],t))}function kh(t,e,n,i,r,s,a,o,l){for(var c=0,u=0,d=a,h=0,f=0,p=0,y=1,S=1,m=1,g=0,v="",_=r,b=s,A=i,M=v;S;)switch(p=g,g=tn()){case 40:if(p!=108&&ot(M,d-1)==58){Yc(M+=ge(Ko(g),"&","&\f"),"&\f")!=-1&&(m=-1);break}case 34:case 39:case 91:M+=Ko(g);break;case 9:case 10:case 13:case 32:M+=aT(p);break;case 92:M+=oT(jc()-1,7);continue;case 47:switch($n()){case 42:case 47:Wo(H2(lT(tn(),jc()),e,n),l);break;default:M+="/"}break;case 123*y:o[c++]=Qt(M)*m;case 125*y:case 59:case 0:switch(g){case 0:case 125:S=0;case 59+u:m==-1&&(M=ge(M,/\f/g,"")),f>0&&Qt(M)-d&&Wo(f>32?fT(M+";",i,n,d-1):fT(ge(M," ","")+";",i,n,d-2),l);break;case 59:M+=";";default:if(Wo(A=uT(M,e,n,c,u,r,o,v,_=[],b=[],d),s),g===123)if(u===0)kh(M,e,A,A,_,s,d,o,b);else switch(h===99&&ot(M,3)===110?100:h){case 100:case 108:case 109:case 115:kh(t,A,A,i&&Wo(uT(t,A,A,0,0,r,o,v,r,_=[],d),b),r,b,d,o,i?_:b);break;default:kh(M,A,A,A,[""],b,0,o,b)}}c=u=f=0,y=m=1,v=M="",d=a;break;case 58:d=1+Qt(M),f=p;default:if(y<1){if(g==123)--y;else if(g==125&&y++==0&&sT()==125)continue}switch(M+=da(g),g*y){case 38:m=u>0?1:(M+="\f",-1);break;case 44:o[c++]=(Qt(M)-1)*m,m=1;break;case 64:$n()===45&&(M+=Ko(tn())),h=$n(),u=d=Qt(v=M+=cT(jc())),g++;break;case 45:p===45&&Qt(M)==2&&(y=0)}}return s}function uT(t,e,n,i,r,s,a,o,l,c,u){for(var d=r-1,h=r===0?s:[""],f=ko(h),p=0,y=0,S=0;p<i;++p)for(var m=0,g=hs(t,d+1,d=eT(y=a[p])),v=t;m<f;++m)(v=Fh(y>0?h[m]+" "+g:ge(g,/&\f/g,h[m])))&&(l[S++]=v);return Zc(t,e,n,r===0?Go:o,l,c,u)}function H2(t,e,n){return Zc(t,e,n,Bh,da(rT()),hs(t,2,-2),0)}function fT(t,e,n,i){return Zc(t,e,n,Ho,hs(t,0,i),hs(t,i+1,-1),i)}function pa(t,e){for(var n="",i=ko(t),r=0;r<i;r++)n+=e(t[r],r,t,e)||"";return n}function dT(t,e,n,i){switch(t.type){case Q1:if(t.children.length)break;case J1:case Ho:return t.return=t.return||t.value;case Bh:return"";case zh:return t.return=t.value+"{"+pa(t.children,i)+"}";case Go:t.value=t.props.join(",")}return Qt(n=pa(t.children,i))?t.return=t.value+"{"+n+"}":""}function pT(t){var e=ko(t);return function(n,i,r,s){for(var a="",o=0;o<e;o++)a+=t[o](n,i,r,s)||"";return a}}function mT(t){return function(e){e.root||(e=e.return)&&t(e)}}function Wh(t){var e=Object.create(null);return function(n){return e[n]===void 0&&(e[n]=t(n)),e[n]}}var k2=function(e,n,i){for(var r=0,s=0;r=s,s=$n(),r===38&&s===12&&(n[i]=1),!qo(s);)tn();return jo(e,en)},W2=function(e,n){var i=-1,r=44;do switch(qo(r)){case 0:r===38&&$n()===12&&(n[i]=1),e[i]+=k2(en-1,n,i);break;case 2:e[i]+=Ko(r);break;case 4:if(r===44){e[++i]=$n()===58?"&\f":"",n[i]=e[i].length;break}default:e[i]+=da(r)}while(r=tn());return e},X2=function(e,n){return Hh(W2(Gh(e),n))},gT=new WeakMap,q2=function(e){if(!(e.type!=="rule"||!e.parent||e.length<1)){for(var n=e.value,i=e.parent,r=e.column===i.column&&e.line===i.line;i.type!=="rule";)if(i=i.parent,!i)return;if(!(e.props.length===1&&n.charCodeAt(0)!==58&&!gT.get(i))&&!r){gT.set(e,!0);for(var s=[],a=X2(n,s),o=i.props,l=0,c=0;l<a.length;l++)for(var u=0;u<o.length;u++,c++)e.props[c]=s[l]?a[l].replace(/&\f/g,o[u]):o[u]+" "+a[l]}}},Y2=function(e){if(e.type==="decl"){var n=e.value;n.charCodeAt(0)===108&&n.charCodeAt(2)===98&&(e.return="",e.value="")}};function yT(t,e){switch(nT(t,e)){case 5103:return _e+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return _e+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return _e+t+qc+t+It+t+t;case 6828:case 4268:return _e+t+It+t+t;case 6165:return _e+t+It+"flex-"+t+t;case 5187:return _e+t+ge(t,/(\w+).+(:[^]+)/,_e+"box-$1$2"+It+"flex-$1$2")+t;case 5443:return _e+t+It+"flex-item-"+ge(t,/flex-|-self/,"")+t;case 4675:return _e+t+It+"flex-line-pack"+ge(t,/align-content|flex-|-self/,"")+t;case 5548:return _e+t+It+ge(t,"shrink","negative")+t;case 5292:return _e+t+It+ge(t,"basis","preferred-size")+t;case 6060:return _e+"box-"+ge(t,"-grow","")+_e+t+It+ge(t,"grow","positive")+t;case 4554:return _e+ge(t,/([^-])(transform)/g,"$1"+_e+"$2")+t;case 6187:return ge(ge(ge(t,/(zoom-|grab)/,_e+"$1"),/(image-set)/,_e+"$1"),t,"")+t;case 5495:case 3959:return ge(t,/(image-set\([^]*)/,_e+"$1$`$1");case 4968:return ge(ge(t,/(.+:)(flex-)?(.*)/,_e+"box-pack:$3"+It+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+_e+t+t;case 4095:case 3583:case 4068:case 2532:return ge(t,/(.+)-inline(.+)/,_e+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Qt(t)-1-e>6)switch(ot(t,e+1)){case 109:if(ot(t,e+4)!==45)break;case 102:return ge(t,/(.+:)(.+)-([^]+)/,"$1"+_e+"$2-$3$1"+qc+(ot(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~Yc(t,"stretch")?yT(ge(t,"stretch","fill-available"),e)+t:t}break;case 4949:if(ot(t,e+1)!==115)break;case 6444:switch(ot(t,Qt(t)-3-(~Yc(t,"!important")&&10))){case 107:return ge(t,":",":"+_e)+t;case 101:return ge(t,/(.+:)([^;!]+)(;|!.+)?/,"$1"+_e+(ot(t,14)===45?"inline-":"")+"box$3$1"+_e+"$2$3$1"+It+"$2box$3")+t}break;case 5936:switch(ot(t,e+11)){case 114:return _e+t+It+ge(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return _e+t+It+ge(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return _e+t+It+ge(t,/[svh]\w+-[tblr]{2}/,"lr")+t}return _e+t+It+t+t}return t}var Z2=function(e,n,i,r){if(e.length>-1&&!e.return)switch(e.type){case Ho:e.return=yT(e.value,e.length);break;case zh:return pa([Zo(e,{value:ge(e.value,"@","@"+_e)})],r);case Go:if(e.length)return Z0(e.props,function(s){switch(Y0(s,/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":return pa([Zo(e,{props:[ge(s,/:(read-\w+)/,":"+qc+"$1")]})],r);case"::placeholder":return pa([Zo(e,{props:[ge(s,/:(plac\w+)/,":"+_e+"input-$1")]}),Zo(e,{props:[ge(s,/:(plac\w+)/,":"+qc+"$1")]}),Zo(e,{props:[ge(s,/:(plac\w+)/,It+"input-$1")]})],r)}return""})}},j2=[Z2],vT=function(e){var n=e.key;if(n==="css"){var i=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(i,function(y){var S=y.getAttribute("data-emotion");S.indexOf(" ")!==-1&&(document.head.appendChild(y),y.setAttribute("data-s",""))})}var r=e.stylisPlugins||j2,s={},a,o=[];a=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+n+' "]'),function(y){for(var S=y.getAttribute("data-emotion").split(" "),m=1;m<S.length;m++)s[S[m]]=!0;o.push(y)});var l,c=[q2,Y2];{var u,d=[dT,mT(function(y){u.insert(y)})],h=pT(c.concat(r,d)),f=function(S){return pa(hT(S),h)};l=function(S,m,g,v){u=g,f(S?S+"{"+m.styles+"}":m.styles),v&&(p.inserted[m.name]=!0)}}var p={key:n,sheet:new $1({key:n,container:a,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:s,registered:{},insert:l};return p.sheet.hydrate(o),p};var lN=!0;function Kc(t,e,n){var i="";return n.split(" ").forEach(function(r){t[r]!==void 0?e.push(t[r]+";"):r&&(i+=r+" ")}),i}var $o=function(e,n,i){var r=e.key+"-"+n.name;(i===!1||lN===!1)&&e.registered[r]===void 0&&(e.registered[r]=n.styles)},Jo=function(e,n,i){$o(e,n,i);var r=e.key+"-"+n.name;if(e.inserted[n.name]===void 0){var s=n;do e.insert(n===s?"."+r:"",s,e.sheet,!0),s=s.next;while(s!==void 0)}};function NT(t){for(var e=0,n,i=0,r=t.length;r>=4;++i,r-=4)n=t.charCodeAt(i)&255|(t.charCodeAt(++i)&255)<<8|(t.charCodeAt(++i)&255)<<16|(t.charCodeAt(++i)&255)<<24,n=(n&65535)*1540483477+((n>>>16)*59797<<16),n^=n>>>24,e=(n&65535)*1540483477+((n>>>16)*59797<<16)^(e&65535)*1540483477+((e>>>16)*59797<<16);switch(r){case 3:e^=(t.charCodeAt(i+2)&255)<<16;case 2:e^=(t.charCodeAt(i+1)&255)<<8;case 1:e^=t.charCodeAt(i)&255,e=(e&65535)*1540483477+((e>>>16)*59797<<16)}return e^=e>>>13,e=(e&65535)*1540483477+((e>>>16)*59797<<16),((e^e>>>15)>>>0).toString(36)}var DT={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};var cN=!1,uN=/[A-Z]|^ms/g,fN=/_EMO_([^_]+?)_([^]*?)_EMO_/g,IT=function(e){return e.charCodeAt(1)===45},PT=function(e){return e!=null&&typeof e!="boolean"},ty=Wh(function(t){return IT(t)?t:t.replace(uN,"-$&").toLowerCase()}),OT=function(e,n){switch(e){case"animation":case"animationName":if(typeof n=="string")return n.replace(fN,function(i,r,s){return Vi={name:r,styles:s,next:Vi},r})}return DT[e]!==1&&!IT(e)&&typeof n=="number"&&n!==0?n+"px":n},hN="Component selectors can only be used in conjunction with @emotion/babel-plugin, the swc Emotion plugin, or another Emotion-aware compiler transform.";function $c(t,e,n){if(n==null)return"";var i=n;if(i.__emotion_styles!==void 0)return i;switch(typeof n){case"boolean":return"";case"object":{var r=n;if(r.anim===1)return Vi={name:r.name,styles:r.styles,next:Vi},r.name;var s=n;if(s.styles!==void 0){var a=s.next;if(a!==void 0)for(;a!==void 0;)Vi={name:a.name,styles:a.styles,next:Vi},a=a.next;var o=s.styles+";";return o}return dN(t,e,n)}case"function":{if(t!==void 0){var l=Vi,c=n(t);return Vi=l,$c(t,e,c)}break}}var u=n;if(e==null)return u;var d=e[u];return d!==void 0?d:u}function dN(t,e,n){var i="";if(Array.isArray(n))for(var r=0;r<n.length;r++)i+=$c(t,e,n[r])+";";else for(var s in n){var a=n[s];if(typeof a!="object"){var o=a;e!=null&&e[o]!==void 0?i+=s+"{"+e[o]+"}":PT(o)&&(i+=ty(s)+":"+OT(s,o)+";")}else{if(s==="NO_COMPONENT_SELECTOR"&&cN)throw new Error(hN);if(Array.isArray(a)&&typeof a[0]=="string"&&(e==null||e[a[0]]===void 0))for(var l=0;l<a.length;l++)PT(a[l])&&(i+=ty(s)+":"+OT(s,a[l])+";");else{var c=$c(t,e,a);switch(s){case"animation":case"animationName":{i+=ty(s)+":"+c+";";break}default:i+=s+"{"+c+"}"}}}}return i}var LT=/label:\s*([^\s;{]+)\s*(;|$)/g,Vi;function yr(t,e,n){if(t.length===1&&typeof t[0]=="object"&&t[0]!==null&&t[0].styles!==void 0)return t[0];var i=!0,r="";Vi=void 0;var s=t[0];if(s==null||s.raw===void 0)i=!1,r+=$c(n,e,s);else{var a=s;r+=a[0]}for(var o=1;o<t.length;o++)if(r+=$c(n,e,t[o]),i){var l=s;r+=l[o]}LT.lastIndex=0;for(var c="",u;(u=LT.exec(r))!==null;)c+="-"+u[1];var d=NT(r)+c;return{name:d,styles:r,next:Vi}}var Jc=W(se()),pN=function(e){return e()},UT=Jc.useInsertionEffect?Jc.useInsertionEffect:!1,Qc=UT||pN,ny=UT||Jc.useLayoutEffect;var BT=!1,ry=Jn.createContext(typeof HTMLElement<"u"?vT({key:"css"}):null),mN=ry.Provider,sy=function(){return(0,eu.useContext)(ry)},Qo=function(e){return(0,eu.forwardRef)(function(n,i){var r=(0,eu.useContext)(ry);return e(n,r,i)})},pi=Jn.createContext({});var td={}.hasOwnProperty,iy="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",zT=function(e,n){var i={};for(var r in n)td.call(n,r)&&(i[r]=n[r]);return i[iy]=e,i},gN=function(e){var n=e.cache,i=e.serialized,r=e.isStringTag;return $o(n,i,r),Qc(function(){return Jo(n,i,r)}),null},yN=Qo(function(t,e,n){var i=t.css;typeof i=="string"&&e.registered[i]!==void 0&&(i=e.registered[i]);var r=t[iy],s=[i],a="";typeof t.className=="string"?a=Kc(e.registered,s,t.className):t.className!=null&&(a=t.className+" ");var o=yr(s,void 0,Jn.useContext(pi));a+=e.key+"-"+o.name;var l={};for(var c in t)td.call(t,c)&&c!=="css"&&c!==iy&&!BT&&(l[c]=t[c]);return l.className=a,n&&(l.ref=n),Jn.createElement(Jn.Fragment,null,Jn.createElement(gN,{cache:e,serialized:o,isStringTag:typeof r=="string"}),Jn.createElement(r,l))}),FT=yN;var ds=W(se());var EF=W(RT()),VT=function(e,n){var i=arguments;if(n==null||!td.call(n,"css"))return ds.createElement.apply(void 0,i);var r=i.length,s=new Array(r);s[0]=FT,s[1]=zT(e,n);for(var a=2;a<r;a++)s[a]=i[a];return ds.createElement.apply(null,s)};(function(t){var e;e||(e=t.JSX||(t.JSX={}))})(VT||(VT={}));var GT=Qo(function(t,e){var n=t.styles,i=yr([n],void 0,ds.useContext(pi)),r=ds.useRef();return ny(function(){var s=e.key+"-global",a=new e.sheet.constructor({key:s,nonce:e.sheet.nonce,container:e.sheet.container,speedy:e.sheet.isSpeedy}),o=!1,l=document.querySelector('style[data-emotion="'+s+" "+i.name+'"]');return e.sheet.tags.length&&(a.before=e.sheet.tags[0]),l!==null&&(o=!0,l.setAttribute("data-emotion",s),a.hydrate([l])),r.current=[a,o],function(){a.flush()}},[e]),ny(function(){var s=r.current,a=s[0],o=s[1];if(o){s[1]=!1;return}if(i.next!==void 0&&Jo(e,i.next,!0),a.tags.length){var l=a.tags[a.tags.length-1].nextElementSibling;a.before=l,a.flush()}e.insert("",i,a,!1)},[e,i.name]),null});function Gi(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return yr(e)}function Hi(){var t=Gi.apply(void 0,arguments),e="animation-"+t.name;return{name:e,styles:"@keyframes "+e+"{"+t.styles+"}",anim:1,toString:function(){return"_EMO_"+this.name+"_"+this.styles+"_EMO_"}}}var ps=W(se());var vN=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,HT=Wh(function(t){return vN.test(t)||t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)<91});var xN=!1,_N=HT,SN=function(e){return e!=="theme"},kT=function(e){return typeof e=="string"&&e.charCodeAt(0)>96?_N:SN},WT=function(e,n,i){var r;if(n){var s=n.shouldForwardProp;r=e.__emotion_forwardProp&&s?function(a){return e.__emotion_forwardProp(a)&&s(a)}:s}return typeof r!="function"&&i&&(r=e.__emotion_forwardProp),r},bN=function(e){var n=e.cache,i=e.serialized,r=e.isStringTag;return $o(n,i,r),Qc(function(){return Jo(n,i,r)}),null},XT=function t(e,n){var i=e.__emotion_real===e,r=i&&e.__emotion_base||e,s,a;n!==void 0&&(s=n.label,a=n.target);var o=WT(e,n,i),l=o||kT(r),c=!l("as");return function(){var u=arguments,d=i&&e.__emotion_styles!==void 0?e.__emotion_styles.slice(0):[];if(s!==void 0&&d.push("label:"+s+";"),u[0]==null||u[0].raw===void 0)d.push.apply(d,u);else{var h=u[0];d.push(h[0]);for(var f=u.length,p=1;p<f;p++)d.push(u[p],h[p])}var y=Qo(function(S,m,g){var v=c&&S.as||r,_="",b=[],A=S;if(S.theme==null){A={};for(var M in S)A[M]=S[M];A.theme=ps.useContext(pi)}typeof S.className=="string"?_=Kc(m.registered,b,S.className):S.className!=null&&(_=S.className+" ");var T=yr(d.concat(b),m.registered,A);_+=m.key+"-"+T.name,a!==void 0&&(_+=" "+a);var N=c&&o===void 0?kT(v):l,C={};for(var E in S)c&&E==="as"||N(E)&&(C[E]=S[E]);return C.className=_,g&&(C.ref=g),ps.createElement(ps.Fragment,null,ps.createElement(bN,{cache:m,serialized:T,isStringTag:typeof v=="string"}),ps.createElement(v,C))});return y.displayName=s!==void 0?s:"Styled("+(typeof r=="string"?r:r.displayName||r.name||"Component")+")",y.defaultProps=e.defaultProps,y.__emotion_real=y,y.__emotion_base=r,y.__emotion_styles=d,y.__emotion_forwardProp=o,Object.defineProperty(y,"toString",{value:function(){return a===void 0&&xN?"NO_COMPONENT_SELECTOR":"."+a}}),y.withComponent=function(S,m){var g=t(S,Xc({},n,m,{shouldForwardProp:WT(y,m,!0)}));return g.apply(void 0,d)},y}};var HF=W(se());var MN=["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"],nd=XT.bind(null);MN.forEach(function(t){nd[t]=nd(t)});var jT=W(lt(),1);function AN(t){return t==null||Object.keys(t).length===0}function ma(t){let{styles:e,defaultTheme:n={}}=t;return(0,jT.jsx)(GT,{styles:typeof e=="function"?r=>e(AN(r)?n:r):e})}function wN(t,e){return nd(t,e)}var $T=wN;function JT(t,e){Array.isArray(t.__emotion_styles)&&(t.__emotion_styles=e(t.__emotion_styles))}var KT=[];function mi(t){return KT[0]=t,yr(KT)}function rd(){return sy()?.nonce}var CN={borderRadius:4},QT=CN;function el(t=8,e=Vc({spacing:t})){if(t.mui)return t;let n=(...i)=>(i.length===0?[1]:i).map(s=>{let a=e(s);return typeof a=="number"?`${a}px`:a}).join(" ");return n.mui=!0,n}function ay(t,e){let n=this;if(n.vars){if(!n.colorSchemes?.[t]||typeof n.getColorSchemeSelector!="function")return{};let i=n.getColorSchemeSelector(t);return i==="&"?e:((i.includes("data-")||i.includes("."))&&(i=`*:where(${i.replace(/\s*&$/,"")}) &`),{[i]:e})}return n.palette.mode===t?e:{}}function RN(t={},...e){let{breakpoints:n={},palette:i={},spacing:r,shape:s={},...a}=t,o=Uc(n),l=el(r),c=Ze({breakpoints:o,direction:"ltr",components:{},palette:{mode:"light",...i},spacing:l,shape:{...QT,...s}},a);return c=Lh(c),c.applyStyles=ay,c=e.reduce((u,d)=>Ze(u,d),c),c.unstable_sxConfig={...gr,...a?.unstable_sxConfig},c.unstable_sx=function(d){return di({sx:d,theme:this})},c.internal_cache={},c}var ga=RN;var eE=W(se(),1);function NN(t){return Object.keys(t).length===0}function DN(t=null){let e=eE.useContext(pi);return!e||NN(e)?t:e}var ya=DN;var PN=ga();function ON(t=PN){return ya(t)}var tl=ON;var tE=W(lt(),1);function oy(t){let e=mi(t);return t!==e&&e.styles?(e.styles.match(/^@layer\s+[^{]*$/)||(e.styles=`@layer global{${e.styles}}`),e):t}function LN({styles:t,themeId:e,defaultTheme:n={}}){let i=tl(n),r=e&&i[e]||i,s=typeof t=="function"?t(r):t;return r.modularCssLayers&&(Array.isArray(s)?s=s.map(a=>oy(typeof a=="function"?a(r):a)):s=oy(s)),(0,tE.jsx)(ma,{styles:s})}var ly=LN;var IN={active:"active",checked:"checked",completed:"completed",disabled:"disabled",error:"error",expanded:"expanded",focused:"focused",focusVisible:"focusVisible",open:"open",readOnly:"readOnly",required:"required",selected:"selected"};function ki(t,e,n="Mui"){let i=IN[e];return i?`${n}-${i}`:`${O0.generate(t)}-${e}`}function Wi(t,e,n="Mui"){let i={};return e.forEach(r=>{i[r]=ki(t,r,n)}),i}function tu(t){let{variants:e,...n}=t,i={variants:e,style:mi(n),isProcessed:!0};return i.style===n||e&&e.forEach(r=>{typeof r.style!="function"&&(r.style=mi(r.style))}),i}var UN=ga();function cy(t){return t!=="ownerState"&&t!=="theme"&&t!=="sx"&&t!=="as"}function va(t,e){return e&&t&&typeof t=="object"&&t.styles&&!t.styles.startsWith("@layer")&&(t.styles=`@layer ${e}{${String(t.styles)}}`),t}function BN(t){return t?(e,n)=>n[t]:null}function zN(t,e,n){t.theme=zo(t.theme)?n:t.theme[e]||t.theme}function sd(t,e,n){let i=typeof e=="function"?e(t):e;if(Array.isArray(i))return i.flatMap(r=>sd(t,r,n));if(Array.isArray(i?.variants)){let r;if(i.isProcessed)r=n?va(i.style,n):i.style;else{let{variants:s,...a}=i;r=n?va(mi(a),n):a}return iE(t,i.variants,[r],n)}return i?.isProcessed?n?va(mi(i.style),n):i.style:n?va(mi(i),n):i}function iE(t,e,n=[],i=void 0){let r;e:for(let s=0;s<e.length;s+=1){let a=e[s];if(typeof a.props=="function"){if(r??={...t,...t.ownerState,ownerState:t.ownerState},!a.props(r))continue}else for(let o in a.props)if(t[o]!==a.props[o]&&t.ownerState?.[o]!==a.props[o])continue e;typeof a.style=="function"?(r??={...t,...t.ownerState,ownerState:t.ownerState},n.push(i?va(mi(a.style(r)),i):a.style(r))):n.push(i?va(mi(a.style),i):a.style)}return n}var nE=new WeakSet;function ad(t={}){let{themeId:e,defaultTheme:n=UN,rootShouldForwardProp:i=cy,slotShouldForwardProp:r=cy}=t;function s(o){zN(o,e,n)}return(o,l={})=>{JT(o,T=>T.filter(N=>!nE.has(N)));let{name:c,slot:u,skipVariantsResolver:d,skipSx:h,overridesResolver:f=BN(GN(u)),...p}=l,y=c&&c.startsWith("Mui")||u?"components":"custom",S=d!==void 0?d:u&&u!=="Root"&&u!=="root"||!1,m=h||!1,g=cy;u==="Root"||u==="root"?g=i:u?g=r:VN(o)&&(g=void 0);let v={},_={shouldForwardProp:g,label:FN(c,u),...p,sxOwner:v},b=$T(o,_),A=T=>{if(T.__emotion_real===T)return T;if(typeof T=="function")return function(C){return sd(C,T,C.theme.modularCssLayers?y:void 0)};if(hi(T)){let N=tu(T);return function(E){return N.variants?sd(E,N,E.theme.modularCssLayers?y:void 0):E.theme.modularCssLayers?va(N.style,y):N.style}}return T},M=(...T)=>{let N=[],C=T.map(A),E=[];if(N.push(s),c&&f&&E.push(function(w){let X=w.theme.components?.[c]?.styleOverrides;if(!X)return null;let re={};for(let le in X)re[le]=sd(w,X[le],w.theme.modularCssLayers?"theme":void 0);return f(w,re)}),c&&!S&&E.push(function(w){let X=w.theme?.components?.[c]?.variants;return X?iE(w,X,[],w.theme.modularCssLayers?"theme":void 0):null}),!m){let I=w=>w.$muiSxOwner&&w.$muiSxOwner!==v?null:di(w);nE.add(I),E.push(I)}if(Array.isArray(C[0])){let I=C.shift(),w=new Array(N.length).fill(""),V=new Array(E.length).fill(""),X;X=[...w,...I,...V],X.raw=[...w,...I.raw,...V],N.unshift(X)}let B=[...N,...C,...E],x=b(...B);return o.muiName&&(x.muiName=o.muiName),x};return b.withConfig&&(M.withConfig=b.withConfig),M}}function FN(t,e){return void 0}function VN(t){return typeof t=="string"&&t.charCodeAt(0)>96}function GN(t){return t&&t.charAt(0).toLowerCase()+t.slice(1)}var od=W(se(),1),HN=typeof window<"u"?od.useLayoutEffect:od.useEffect,vr=HN;function kN(t,e=Number.MIN_SAFE_INTEGER,n=Number.MAX_SAFE_INTEGER){return Math.max(e,Math.min(t,n))}var uy=kN;function hy(t,e=0,n=1){return uy(t,e,n)}function WN(t){t=t.slice(1);let e=new RegExp(`.{1,${t.length>=6?2:1}}`,"g"),n=t.match(e);return n&&n[0].length===1&&(n=n.map(i=>i+i)),n?`rgb${n.length===4?"a":""}(${n.map((i,r)=>r<3?parseInt(i,16):Math.round(parseInt(i,16)/255*1e3)/1e3).join(", ")})`:""}function ms(t){if(t.type)return t;if(t.charAt(0)==="#")return ms(WN(t));let e=t.indexOf("("),n=t.substring(0,e);if(!["rgb","rgba","hsl","hsla","color"].includes(n))throw new Error(gn(9,t));let i=t.substring(e+1,t.length-1),r;if(n==="color"){if(i=i.split(/\s*\/\s*|\s+/),r=i.shift(),!["srgb","display-p3","a98-rgb","prophoto-rgb","rec-2020"].includes(r))throw new Error(gn(10,r))}else i=i.split(",");return i=i.map(s=>parseFloat(s)),{type:n,values:i,colorSpace:r}}var dy=t=>{let e=ms(t);return e.values.slice(0,3).map((n,i)=>e.type.includes("hsl")&&i!==0?`${n}%`:n).join(" ")},gs=(t,e)=>{try{return dy(t)}catch{return t}};function ld(t){let{type:e,colorSpace:n}=t,{values:i}=t;return e.includes("rgb")?i=i.map((r,s)=>s<3?parseInt(r,10):r):e.includes("hsl")&&(i[1]=`${i[1]}%`,i[2]=`${i[2]}%`),e.includes("color")?(i.length===4&&(i=[...i.slice(0,3),`/${i[3]}`]),i=`${n} ${i.join(" ")}`):i=`${i.join(", ")}`,`${e}(${i})`}function nu(t){t=ms(t);let{values:e}=t,n=e[0],i=e[1]/100,r=e[2]/100,s=i*Math.min(r,1-r),a=(c,u=(c+n/30)%12)=>r-s*Math.max(Math.min(u-3,9-u,1),-1),o="rgb",l=[Math.round(a(0)*255),Math.round(a(8)*255),Math.round(a(4)*255)];return t.type==="hsla"&&(o+="a",l.push(e[3])),ld({type:o,values:l})}function fy(t){t=ms(t);let e=t.type==="hsl"||t.type==="hsla"?ms(nu(t)).values:t.values;return e=e.map(n=>(t.type!=="color"&&(n/=255),n<=.03928?n/12.92:((n+.055)/1.055)**2.4)),Number((.2126*e[0]+.7152*e[1]+.0722*e[2]).toFixed(3))}function rE(t,e){let n=fy(t),i=fy(e);return(Math.max(n,i)+.05)/(Math.min(n,i)+.05)}function py(t,e){return t=ms(t),e=hy(e),(t.type==="rgb"||t.type==="hsl")&&(t.type+="a"),t.values[3]=e,ld(t)}function ys(t,e,n){try{return py(t,e)}catch{return t}}function nl(t,e){if(t=ms(t),e=hy(e),t.type.includes("hsl"))t.values[2]*=1-e;else if(t.type.includes("rgb")||t.type.includes("color"))for(let n=0;n<3;n+=1)t.values[n]*=1-e;return ld(t)}function Ee(t,e,n){try{return nl(t,e)}catch{return t}}function il(t,e){if(t=ms(t),e=hy(e),t.type.includes("hsl"))t.values[2]+=(100-t.values[2])*e;else if(t.type.includes("rgb"))for(let n=0;n<3;n+=1)t.values[n]+=(255-t.values[n])*e;else if(t.type.includes("color"))for(let n=0;n<3;n+=1)t.values[n]+=(1-t.values[n])*e;return ld(t)}function Ae(t,e,n){try{return il(t,e)}catch{return t}}function XN(t,e=.15){return fy(t)>.5?nl(t,e):il(t,e)}function iu(t,e,n){try{return XN(t,e)}catch{return t}}var yE=W(se(),1);var aE=W(se(),1);var sE=W(se(),1),qN=sE.createContext(null),cd=qN;var my=W(se(),1);function xr(){return my.useContext(cd)}var oE=W(lt(),1);function YN(t,e){return typeof e=="function"?e(t):{...t,...e}}function ZN(t){let{children:e,theme:n}=t,i=xr(),r=aE.useMemo(()=>i===null?{...n}:YN(i,n),[n,i]);return(0,oE.jsx)(cd.Provider,{value:r,children:e})}var ud=ZN;var gy=W(se(),1);var lE=W(lt(),1),jN=gy.createContext(void 0);function KN({value:t,...e}){return(0,lE.jsx)(jN.Provider,{value:t??!0,...e})}var cE=KN;var fd=W(se(),1);var uE=W(lt(),1),fE=fd.createContext(void 0);function $N({value:t,children:e}){return(0,uE.jsx)(fE.Provider,{value:t,children:e})}function JN(t){let{theme:e,name:n,props:i}=t;if(!e||!e.components||!e.components[n])return i;let r=e.components[n];return r.defaultProps?pr(r.defaultProps,i,e.components.mergeClassNameAndStyle):!r.styleOverrides&&!r.variants?pr(r,i,e.components.mergeClassNameAndStyle):i}function yy({props:t,name:e}){let n=fd.useContext(fE);return JN({props:t,name:e,theme:{components:n}})}var hd=$N;var ru=W(se(),1),hE=0;function QN(t){let[e,n]=ru.useState(t),i=t||e;return ru.useEffect(()=>{e==null&&(hE+=1,n(`mui-${hE}`))},[e]),i}var eD={...ru},dE=eD.useId;function rl(t){if(dE!==void 0){let e=dE();return t??e}return QN(t)}var pE=W(lt(),1);function vy(t){let e=ya(),n=rl()||"",i=rd(),{modularCssLayers:r}=t,s="mui.global, mui.components, mui.theme, mui.custom, mui.sx";return!r||e!==null?s="":typeof r=="string"?s=r.replace(/mui(?!\.)/g,s):s=`@layer ${s};`,vr(()=>{let a=document.querySelector("head");if(!a)return;let o=a.firstChild;if(s){if(o&&o.hasAttribute?.("data-mui-layer-order")&&o.getAttribute("data-mui-layer-order")===n)return;let l=document.createElement("style");l.setAttribute("data-mui-layer-order",n),i&&l.setAttribute("nonce",i),l.textContent=s,a.prepend(l)}else a.querySelector(`style[data-mui-layer-order="${n}"]`)?.remove()},[s,n,i]),s?(0,pE.jsx)(ly,{styles:s}):null}var sl=W(lt(),1),mE={};function gE(t,e,n,i=!1){return yE.useMemo(()=>{let r=t&&e[t]||e;if(typeof n=="function"){let s=n(r),a=t?{...e,[t]:s}:s;return i?()=>a:a}return t?{...e,[t]:n}:{...e,...n}},[t,e,n,i])}function tD(t){let{children:e,theme:n,themeId:i}=t,r=ya(mE),s=xr()||mE,a=gE(i,r,n),o=gE(i,s,n,!0),l=(i?a[i]:a).direction==="rtl",c=vy(a);return(0,sl.jsx)(ud,{theme:o,children:(0,sl.jsx)(pi.Provider,{value:a,children:(0,sl.jsx)(cE,{value:l,children:(0,sl.jsxs)(hd,{value:i?a[i].components:a.components,children:[c,e]})})})})}var al=tD;var vE={theme:void 0};function dd(t){let e,n;return function(r){let s=e;return(s===void 0||r.theme!==n)&&(vE.theme=r.theme,s=tu(t(vE)),e=s,n=r.theme),s}}var Bt=W(se(),1);var nD=W(se(),1),xE=W(lt(),1),su="mode",au="color-scheme",iD="data-color-scheme",rD={...nD},j5=rD.useSyncExternalStore;function vs(t){return JSON.stringify(t).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")}function xa(t,e){let n=t.split("%s"),i=[];for(let r=0;r<n.length;r+=1)r>0&&i.push(e),n[r]&&i.push(vs(n[r]));return i.join(" + ")||'""'}function _E(t){let{defaultMode:e="system",defaultLightColorScheme:n="light",defaultDarkColorScheme:i="dark",modeStorageKey:r=su,colorSchemeStorageKey:s=au,attribute:a=iD,colorSchemeNode:o="document.documentElement",nonce:l}=t||{},c="",u=a;if(a==="class"&&(u=".%s"),a==="data"&&(u="[data-%s]"),u.startsWith(".")){let h=u.substring(1);c+=`${o}.classList.remove(${xa(h,"light")}, ${xa(h,"dark")});
      ${o}.classList.add(${xa(h,"colorScheme")});`}let d=u.match(/\[([^[\]]+)\]/);if(d){let h=d[1].indexOf("="),f=h===-1?d[1]:d[1].slice(0,h),p=h===-1?void 0:d[1].slice(h+1);p||(c+=`${o}.removeAttribute(${xa(f,"light")});
      ${o}.removeAttribute(${xa(f,"dark")});`);let y=p?xa(p.replace(/^(['"])(.*)\1$/,"$2"),"colorScheme"):'""';c+=`
      ${o}.setAttribute(${xa(f,"colorScheme")}, ${y});`}else u.startsWith(".")||(c+=`${o}.setAttribute(${vs(u)}, colorScheme);`);return(0,xE.jsx)("script",{suppressHydrationWarning:!0,nonce:typeof window>"u"?l:"",dangerouslySetInnerHTML:{__html:`(function() {
try {
  let colorScheme = '';
  const mode = localStorage.getItem(${vs(r)}) || ${vs(e)};
  const dark = localStorage.getItem(${vs(`${s}-dark`)}) || ${vs(i)};
  const light = localStorage.getItem(${vs(`${s}-light`)}) || ${vs(n)};
  if (mode === 'system') {
    // handle system mode
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    if (mql.matches) {
      colorScheme = dark
    } else {
      colorScheme = light
    }
  }
  if (mode === 'light') {
    colorScheme = light;
  }
  if (mode === 'dark') {
    colorScheme = dark;
  }
  if (colorScheme) {
    ${c}
  }
} catch(e){}})();`}},"mui-color-scheme-init")}var Ut=W(se(),1);function sD(){}var aD=({key:t,storageWindow:e})=>(!e&&typeof window<"u"&&(e=window),{get(n){if(typeof window>"u")return;if(!e)return n;let i;try{i=e.localStorage.getItem(t)}catch{}return i||n},set:n=>{if(e)try{e.localStorage.setItem(t,n)}catch{}},subscribe:n=>{if(!e)return sD;let i=r=>{let s=r.newValue;r.key===t&&n(s)};return e.addEventListener("storage",i),()=>{e.removeEventListener("storage",i)}}}),SE=aD;function xy(){}function bE(t){if(typeof window<"u"&&typeof window.matchMedia=="function"&&t==="system")return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function ME(t,e){if(t.mode==="light"||t.mode==="system"&&t.systemMode==="light")return e("light");if(t.mode==="dark"||t.mode==="system"&&t.systemMode==="dark")return e("dark")}function oD(t){return ME(t,e=>{if(e==="light")return t.lightColorScheme;if(e==="dark")return t.darkColorScheme})}function _y(t){let{defaultMode:e="light",defaultLightColorScheme:n,defaultDarkColorScheme:i,supportedColorSchemes:r=[],modeStorageKey:s=su,colorSchemeStorageKey:a=au,storageWindow:o=typeof window>"u"?void 0:window,storageManager:l=SE,noSsr:c=!1}=t,u=r.join(","),d=r.length>1,h=Ut.useMemo(()=>l?.({key:s,storageWindow:o}),[l,s,o]),f=Ut.useMemo(()=>l?.({key:`${a}-light`,storageWindow:o}),[l,a,o]),p=Ut.useMemo(()=>l?.({key:`${a}-dark`,storageWindow:o}),[l,a,o]),[y,S]=Ut.useState(()=>{let T=h?.get(e)||e,N=f?.get(n)||n,C=p?.get(i)||i;return{mode:T,systemMode:bE(T),lightColorScheme:N,darkColorScheme:C}}),[m,g]=Ut.useState(c||!d);Ut.useEffect(()=>{g(!0)},[]);let v=oD(y),_=Ut.useCallback(T=>{S(N=>{if(T===N.mode)return N;let C=T??e;return h?.set(C),{...N,mode:C,systemMode:bE(C)}})},[h,e]),b=Ut.useCallback(T=>{T?typeof T=="string"?T&&!u.includes(T)?console.error(`\`${T}\` does not exist in \`theme.colorSchemes\`.`):S(N=>{let C={...N};return ME(N,E=>{E==="light"&&(f?.set(T),C.lightColorScheme=T),E==="dark"&&(p?.set(T),C.darkColorScheme=T)}),C}):S(N=>{let C={...N},E=T.light===null?n:T.light,B=T.dark===null?i:T.dark;return E&&(u.includes(E)?(C.lightColorScheme=E,f?.set(E)):console.error(`\`${E}\` does not exist in \`theme.colorSchemes\`.`)),B&&(u.includes(B)?(C.darkColorScheme=B,p?.set(B)):console.error(`\`${B}\` does not exist in \`theme.colorSchemes\`.`)),C}):S(N=>(f?.set(n),p?.set(i),{...N,lightColorScheme:n,darkColorScheme:i}))},[u,f,p,n,i]),A=Ut.useCallback(T=>{y.mode==="system"&&S(N=>{let C=T?.matches?"dark":"light";return N.systemMode===C?N:{...N,systemMode:C}})},[y.mode]),M=Ut.useRef(A);return M.current=A,Ut.useEffect(()=>{if(typeof window.matchMedia!="function"||!d)return;let T=(...C)=>M.current(...C),N=window.matchMedia("(prefers-color-scheme: dark)");return N.addListener(T),T(N),()=>{N.removeListener(T)}},[d]),Ut.useEffect(()=>{if(d){let T=h?.subscribe(E=>{(!E||["light","dark","system"].includes(E))&&_(E||e)})||xy,N=f?.subscribe(E=>{(!E||u.match(E))&&b({light:E})})||xy,C=p?.subscribe(E=>{(!E||u.match(E))&&b({dark:E})})||xy;return()=>{T(),N(),C()}}},[b,_,u,e,o,d,h,f,p]),{...y,mode:m?y.mode:void 0,systemMode:m?y.systemMode:void 0,colorScheme:m?v:void 0,setMode:_,setColorScheme:b}}var ol=W(lt(),1),lD="*{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}";function pd(t){let{themeId:e,theme:n={},modeStorageKey:i=su,colorSchemeStorageKey:r=au,disableTransitionOnChange:s=!1,defaultColorScheme:a,resolveTheme:o}=t,l={allColorSchemes:[],colorScheme:void 0,darkColorScheme:void 0,lightColorScheme:void 0,mode:void 0,setColorScheme:()=>{},setMode:()=>{},systemMode:void 0},c=Bt.createContext(void 0),u=()=>Bt.useContext(c)||l,d={},h={};function f(m){let{children:g,theme:v,modeStorageKey:_=i,colorSchemeStorageKey:b=r,disableTransitionOnChange:A=s,storageManager:M,storageWindow:T=typeof window>"u"?void 0:window,documentNode:N=typeof document>"u"?void 0:document,colorSchemeNode:C=typeof document>"u"?void 0:document.documentElement,disableNestedContext:E=!1,disableStyleSheetGeneration:B=!1,defaultMode:x="system",forceThemeRerender:I=!1,noSsr:w}=m,V=Bt.useRef(!1),X=rd(),re=xr(),le=Bt.useContext(c),Le=!!le&&!E,nt=Bt.useMemo(()=>v||(typeof n=="function"?n():n),[v]),_t=nt[e],ce=_t||nt,{colorSchemes:gt=d,components:Me=h,cssVarPrefix:We}=ce,zn=Object.keys(gt).filter(Z=>!!gt[Z]).join(","),me=Bt.useMemo(()=>zn.split(","),[zn]),qt=typeof a=="string"?a:a.light,ct=typeof a=="string"?a:a.dark,sn=gt[qt]&&gt[ct]?x:gt[ce.defaultColorScheme]?.palette?.mode||ce.palette?.mode,{mode:an,setMode:bi,systemMode:Mi,lightColorScheme:_n,darkColorScheme:Nr,colorScheme:Dr,setColorScheme:D}=_y({supportedColorSchemes:me,defaultLightColorScheme:qt,defaultDarkColorScheme:ct,modeStorageKey:_,colorSchemeStorageKey:b,defaultMode:sn,storageManager:M,storageWindow:T,noSsr:w}),L=an,z=Dr;Le&&(L=le.mode,z=le.colorScheme);let F=z||ce.defaultColorScheme;ce.vars&&!I&&(F=ce.defaultColorScheme);let U=Bt.useMemo(()=>{let Z=ce.generateThemeVars?.()||ce.vars,ie={...ce,components:Me,colorSchemes:gt,cssVarPrefix:We,vars:Z};if(typeof ie.generateSpacing=="function"&&(ie.spacing=ie.generateSpacing()),F){let j=gt[F];j&&typeof j=="object"&&Object.keys(j).forEach(J=>{j[J]&&typeof j[J]=="object"?ie[J]={...ie[J],...j[J]}:ie[J]=j[J]})}return o?o(ie):ie},[ce,F,Me,gt,We]),K=ce.colorSchemeSelector;vr(()=>{if(z&&C&&K&&K!=="media"){let Z=K,ie=K;if(Z==="class"&&(ie=".%s"),Z==="data"&&(ie="[data-%s]"),Z?.startsWith("data-")&&!Z.includes("%s")&&(ie=`[${Z}="%s"]`),ie.startsWith("."))C.classList.remove(...me.map(j=>ie.substring(1).replace("%s",j))),C.classList.add(ie.substring(1).replace("%s",z));else{let j=ie.replace("%s",z).match(/\[([^\]]+)\]/);if(j){let[J,Ce]=j[1].split("=");Ce||me.forEach(k=>{C.removeAttribute(J.replace(z,k))}),C.setAttribute(J,Ce?Ce.replace(/"|'/g,""):"")}else C.setAttribute(ie,z)}}},[z,K,C,me]),Bt.useEffect(()=>{let Z;if(A&&V.current&&N){let ie=N.createElement("style");X&&ie.setAttribute("nonce",X),ie.appendChild(N.createTextNode(lD)),N.head.appendChild(ie),window.getComputedStyle(N.body),Z=setTimeout(()=>{N.head.removeChild(ie)},1)}return()=>{clearTimeout(Z)}},[z,A,N,X]),Bt.useEffect(()=>(V.current=!0,()=>{V.current=!1}),[]);let q=Bt.useMemo(()=>({allColorSchemes:me,colorScheme:z,darkColorScheme:Nr,lightColorScheme:_n,mode:L,setColorScheme:D,setMode:bi,systemMode:Mi}),[me,z,Nr,_n,L,D,bi,Mi,U.colorSchemeSelector]),ee=!0;(B||ce.cssVariables===!1||Le&&re?.cssVarPrefix===We)&&(ee=!1);let Ie=(0,ol.jsxs)(Bt.Fragment,{children:[(0,ol.jsx)(al,{themeId:_t?e:void 0,theme:U,children:g}),ee&&(0,ol.jsx)(ma,{styles:U.generateStyleSheets?.()||[]})]});return Le?Ie:(0,ol.jsx)(c.Provider,{value:q,children:Ie})}let p=typeof a=="string"?a:a.light,y=typeof a=="string"?a:a.dark;return{CssVarsProvider:f,useColorScheme:u,getInitColorSchemeScript:m=>_E({colorSchemeStorageKey:r,defaultLightColorScheme:p,defaultDarkColorScheme:y,modeStorageKey:i,...m})}}function md(t=""){function e(...i){if(!i.length)return"";let r=i[0];return typeof r=="string"&&!r.match(/(#|\(|\)|(-?(\d*\.)?\d+)(px|em|%|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc))|^(-?(\d*\.)?\d+)$|(\d+ \d+ \d+)/)?`, var(--${t?`${t}-`:""}${r}${e(...i.slice(1))})`:`, ${r}`}return(i,...r)=>`var(--${t?`${t}-`:""}${i}${e(...r)})`}var cD=new Set(["__proto__","constructor","prototype"]),TE=(t,e,n,i=[])=>{let r=t;for(let s=0;s<e.length;s+=1){let a=e[s];if(cD.has(a))break;s===e.length-1?Array.isArray(r)?r[Number(a)]=n:r&&typeof r=="object"&&(r[a]=n):r&&typeof r=="object"&&(r[a]||(r[a]=i.includes(a)?[]:{}),r=r[a])}},uD=(t,e,n)=>{function i(r,s=[],a=[]){Object.entries(r).forEach(([o,l])=>{(!n||n&&!n([...s,o]))&&l!=null&&(typeof l=="object"&&Object.keys(l).length>0?i(l,[...s,o],Array.isArray(l)?[...a,o]:a):e([...s,o],l,a))})}i(t)},fD=(t,e)=>typeof e=="number"?["lineHeight","fontWeight","opacity","zIndex"].some(i=>t.includes(i))||t[t.length-1].toLowerCase().includes("opacity")?e:`${e}px`:e;function ou(t,e){let{prefix:n,shouldSkipGeneratingVar:i}=e||{},r={},s={},a={};return uD(t,(o,l,c)=>{if((typeof l=="string"||typeof l=="number")&&(!i||!i(o,l))){let u=`--${n?`${n}-`:""}${o.join("-")}`,d=fD(o,l);Object.assign(r,{[u]:d}),TE(s,o,`var(${u})`,c),TE(a,o,`var(${u}, ${d})`,c)}},o=>o[0]==="vars"),{css:r,vars:s,varsWithDefaults:a}}function hD(t,e={}){let{getSelector:n=m,disableCssColorScheme:i,colorSchemeSelector:r,enableContrastVars:s}=e,{colorSchemes:a={},components:o,defaultColorScheme:l="light",...c}=t,{vars:u,css:d,varsWithDefaults:h}=ou(c,e),f=h,p={},{[l]:y,...S}=a;if(Object.entries(S||{}).forEach(([_,b])=>{let{vars:A,css:M,varsWithDefaults:T}=ou(b,e);f=Ze(f,T),p[_]={css:M,vars:A}}),y){let{css:_,vars:b,varsWithDefaults:A}=ou(y,e);f=Ze(f,A),p[l]={css:_,vars:b}}function m(_,b){let A=r;if(r==="class"&&(A=".%s"),r==="data"&&(A="[data-%s]"),r?.startsWith("data-")&&!r.includes("%s")&&(A=`[${r}="%s"]`),_){if(A==="media")return t.defaultColorScheme===_?":root":{[`@media (prefers-color-scheme: ${a[_]?.palette?.mode||_})`]:{":root":b}};if(A)return t.defaultColorScheme===_?`:root, ${A.replace("%s",String(_))}`:A.replace("%s",String(_))}return":root"}return{vars:f,generateThemeVars:()=>{let _={...u};return Object.entries(p).forEach(([,{vars:b}])=>{_=Ze(_,b)}),_},generateStyleSheets:()=>{let _=[],b=t.defaultColorScheme||"light";function A(N,C){Object.keys(C).length&&_.push(typeof N=="string"?{[N]:{...C}}:N)}A(n(void 0,{...d}),d);let{[b]:M,...T}=p;if(M){let{css:N}=M,C=a[b]?.palette?.mode,E=!i&&C?{colorScheme:C,...N}:{...N};A(n(b,{...E}),E)}return Object.entries(T).forEach(([N,{css:C}])=>{let E=a[N]?.palette?.mode,B=!i&&E?{colorScheme:E,...C}:{...C};A(n(N,{...B}),B)}),s&&_.push({":root":{"--__l-threshold":"0.7","--__l":"clamp(0, (l / var(--__l-threshold) - 1) * -infinity, 1)","--__a":"clamp(0.87, (l / var(--__l-threshold) - 1) * -infinity, 1)"}}),_}}}var Sy=hD;function by(t){return function(n){return t==="media"?`@media (prefers-color-scheme: ${n})`:t?t.startsWith("data-")&&!t.includes("%s")?`[${t}="${n}"] &`:t==="class"?`.${n} &`:t==="data"?`[data-${n}] &`:`${t.replace("%s",n)} &`:"&"}}var dD={black:"#000",white:"#fff"},ll=dD;var pD={50:"#fafafa",100:"#f5f5f5",200:"#eeeeee",300:"#e0e0e0",400:"#bdbdbd",500:"#9e9e9e",600:"#757575",700:"#616161",800:"#424242",900:"#212121",A100:"#f5f5f5",A200:"#eeeeee",A400:"#bdbdbd",A700:"#616161"},EE=pD;var mD={50:"#f3e5f5",100:"#e1bee7",200:"#ce93d8",300:"#ba68c8",400:"#ab47bc",500:"#9c27b0",600:"#8e24aa",700:"#7b1fa2",800:"#6a1b9a",900:"#4a148c",A100:"#ea80fc",A200:"#e040fb",A400:"#d500f9",A700:"#aa00ff"},_a=mD;var gD={50:"#ffebee",100:"#ffcdd2",200:"#ef9a9a",300:"#e57373",400:"#ef5350",500:"#f44336",600:"#e53935",700:"#d32f2f",800:"#c62828",900:"#b71c1c",A100:"#ff8a80",A200:"#ff5252",A400:"#ff1744",A700:"#d50000"},Sa=gD;var yD={50:"#fff3e0",100:"#ffe0b2",200:"#ffcc80",300:"#ffb74d",400:"#ffa726",500:"#ff9800",600:"#fb8c00",700:"#f57c00",800:"#ef6c00",900:"#e65100",A100:"#ffd180",A200:"#ffab40",A400:"#ff9100",A700:"#ff6d00"},cl=yD;var vD={50:"#e3f2fd",100:"#bbdefb",200:"#90caf9",300:"#64b5f6",400:"#42a5f5",500:"#2196f3",600:"#1e88e5",700:"#1976d2",800:"#1565c0",900:"#0d47a1",A100:"#82b1ff",A200:"#448aff",A400:"#2979ff",A700:"#2962ff"},ba=vD;var xD={50:"#e1f5fe",100:"#b3e5fc",200:"#81d4fa",300:"#4fc3f7",400:"#29b6f6",500:"#03a9f4",600:"#039be5",700:"#0288d1",800:"#0277bd",900:"#01579b",A100:"#80d8ff",A200:"#40c4ff",A400:"#00b0ff",A700:"#0091ea"},Ma=xD;var _D={50:"#e8f5e9",100:"#c8e6c9",200:"#a5d6a7",300:"#81c784",400:"#66bb6a",500:"#4caf50",600:"#43a047",700:"#388e3c",800:"#2e7d32",900:"#1b5e20",A100:"#b9f6ca",A200:"#69f0ae",A400:"#00e676",A700:"#00c853"},Ta=_D;function CE(){return{text:{primary:"rgba(0, 0, 0, 0.87)",secondary:"rgba(0, 0, 0, 0.6)",disabled:"rgba(0, 0, 0, 0.38)"},divider:"rgba(0, 0, 0, 0.12)",background:{paper:ll.white,default:ll.white},action:{active:"rgba(0, 0, 0, 0.54)",hover:"rgba(0, 0, 0, 0.04)",hoverOpacity:.04,selected:"rgba(0, 0, 0, 0.08)",selectedOpacity:.08,disabled:"rgba(0, 0, 0, 0.26)",disabledBackground:"rgba(0, 0, 0, 0.12)",disabledOpacity:.38,focus:"rgba(0, 0, 0, 0.12)",focusOpacity:.12,activatedOpacity:.12}}}var My=CE();function RE(){return{text:{primary:ll.white,secondary:"rgba(255, 255, 255, 0.7)",disabled:"rgba(255, 255, 255, 0.5)",icon:"rgba(255, 255, 255, 0.5)"},divider:"rgba(255, 255, 255, 0.12)",background:{paper:"#121212",default:"#121212"},action:{active:ll.white,hover:"rgba(255, 255, 255, 0.08)",hoverOpacity:.08,selected:"rgba(255, 255, 255, 0.16)",selectedOpacity:.16,disabled:"rgba(255, 255, 255, 0.3)",disabledBackground:"rgba(255, 255, 255, 0.12)",disabledOpacity:.38,focus:"rgba(255, 255, 255, 0.12)",focusOpacity:.12,activatedOpacity:.24}}}var gd=RE();function AE(t,e,n,i){let r=i.light||i,s=i.dark||i*1.5;t[e]||(t.hasOwnProperty(n)?t[e]=t[n]:e==="light"?t.light=il(t.main,r):e==="dark"&&(t.dark=nl(t.main,s)))}function wE(t,e,n,i,r){let s=r.light||r,a=r.dark||r*1.5;e[n]||(e.hasOwnProperty(i)?e[n]=e[i]:n==="light"?e.light=`color-mix(in ${t}, ${e.main}, #fff ${(s*100).toFixed(0)}%)`:n==="dark"&&(e.dark=`color-mix(in ${t}, ${e.main}, #000 ${(a*100).toFixed(0)}%)`))}function SD(t="light"){return t==="dark"?{main:ba[200],light:ba[50],dark:ba[400]}:{main:ba[700],light:ba[400],dark:ba[800]}}function bD(t="light"){return t==="dark"?{main:_a[200],light:_a[50],dark:_a[400]}:{main:_a[500],light:_a[300],dark:_a[700]}}function MD(t="light"){return t==="dark"?{main:Sa[500],light:Sa[300],dark:Sa[700]}:{main:Sa[700],light:Sa[400],dark:Sa[800]}}function TD(t="light"){return t==="dark"?{main:Ma[400],light:Ma[300],dark:Ma[700]}:{main:Ma[700],light:Ma[500],dark:Ma[900]}}function ED(t="light"){return t==="dark"?{main:Ta[400],light:Ta[300],dark:Ta[700]}:{main:Ta[800],light:Ta[500],dark:Ta[900]}}function AD(t="light"){return t==="dark"?{main:cl[400],light:cl[300],dark:cl[700]}:{main:"#ed6c02",light:cl[500],dark:cl[900]}}function wD(t){return`oklch(from ${t} var(--__l) 0 h / var(--__a))`}function Ea(t){let{mode:e="light",contrastThreshold:n=3,tonalOffset:i=.2,colorSpace:r,...s}=t,a=t.primary||SD(e),o=t.secondary||bD(e),l=t.error||MD(e),c=t.info||TD(e),u=t.success||ED(e),d=t.warning||AD(e);function h(S){return r?wD(S):rE(S,gd.text.primary)>=n?gd.text.primary:My.text.primary}let f=({color:S,name:m,mainShade:g=500,lightShade:v=300,darkShade:_=700})=>{if(S={...S},!S.main&&S[g]&&(S.main=S[g]),!S.hasOwnProperty("main"))throw new Error(gn(11,m?` (${m})`:"",g));if(typeof S.main!="string")throw new Error(gn(12,m?` (${m})`:"",JSON.stringify(S.main)));return r?(wE(r,S,"light",v,i),wE(r,S,"dark",_,i)):(AE(S,"light",v,i),AE(S,"dark",_,i)),S.contrastText||(S.contrastText=h(S.main)),S},p;return e==="light"?p=CE():e==="dark"&&(p=RE()),Ze({common:{...ll},mode:e,primary:f({color:a,name:"primary"}),secondary:f({color:o,name:"secondary",mainShade:"A400",lightShade:"A200",darkShade:"A700"}),error:f({color:l,name:"error"}),warning:f({color:d,name:"warning"}),info:f({color:c,name:"info"}),success:f({color:u,name:"success"}),grey:EE,contrastThreshold:n,getContrastText:h,augmentColor:f,tonalOffset:i,...p},s)}var CD="--_focusVisible-shadow",NE=2;function yd(t,e){return e.reduce((n,i)=>i&&"focusVisible"in i?Ze(n,{focusVisible:i.focusVisible}):n,{focusVisible:t}).focusVisible}var DE=new WeakSet;function PE(t,e){let n=[t,...e.filter(i=>i&&"focusVisible"in i).map(i=>i.focusVisible)];for(let i=n.length-1;i>=0;i-=1){let r=n[i];if(r==null||typeof r!="object")return!1;if(r.outlineColor!==void 0)return DE.has(r)}return!1}function Ty(t,e){let n={outlineStyle:"solid",outlineColor:e,outlineWidth:2,outlineOffset:NE,boxShadow:`var(${CD}, 0 0)`,...t===!0?null:t};return delete n.insetOverrides,DE.add(n),n}function vd(t,e,n){if(e==null||e===!1){delete t.unstable_focusVisibleInsetOverrides;return}let{insetOverrides:i}=e===!0?{}:e;t.focusVisible=Ty(e,n),i&&(t.unstable_focusVisibleInsetOverrides=Ze(t.unstable_focusVisibleInsetOverrides??{},i))}var RD=new Set(["thin","medium","thick","inherit","initial","unset","revert","revert-layer"]),ND=new Set(["none","initial","inherit","unset","revert","revert-layer"]);function DD(t){return ND.has(t.trim().toLowerCase())||/\binset\b/.test(t)?t:`inset ${t}`}function PD(t,e=NE){return typeof t=="number"?-t:typeof t=="string"&&!RD.has(t.trim().toLowerCase())?`calc(-1 * ${t})`:typeof e=="number"?-e:`calc(-1 * ${e})`}function OD({outlineOffset:t,outlineWidth:e,boxShadow:n}){return{outlineOffset:PD(e,t),...typeof n=="string"&&{boxShadow:DD(n)}}}function OE(t){let e=this.focusVisible;if(!e)return{};if(t==="outset")return e;let n=this.unstable_focusVisibleInsetOverrides;return{...e,...OD({...e,outlineWidth:n?.outlineWidth??e.outlineWidth}),...n}}function xd(t){let e={};return Object.entries(t).forEach(i=>{let[r,s]=i;typeof s=="object"&&(e[r]=`${s.fontStyle?`${s.fontStyle} `:""}${s.fontVariant?`${s.fontVariant} `:""}${s.fontWeight?`${s.fontWeight} `:""}${s.fontStretch?`${s.fontStretch} `:""}${s.fontSize||""}${s.lineHeight?`/${s.lineHeight} `:""}${s.fontFamily||""}`)}),e}function Ey(t,e){return{toolbar:{minHeight:56,[t.up("xs")]:{"@media (orientation: landscape)":{minHeight:48}},[t.up("sm")]:{minHeight:64}},...e}}function LD(t){return Math.round(t*1e5)/1e5}var LE={textTransform:"uppercase"},IE='"Roboto", "Helvetica", "Arial", sans-serif';function lu(t,e){let{fontFamily:n=IE,fontSize:i=14,fontWeightLight:r=300,fontWeightRegular:s=400,fontWeightMedium:a=500,fontWeightBold:o=700,htmlFontSize:l=16,allVariants:c,pxToRem:u,...d}=typeof e=="function"?e(t):e,h=i/14,f=u||(S=>`${S/l*h}rem`),p=(S,m,g,v,_)=>({fontFamily:n,fontWeight:S,fontSize:f(m),lineHeight:g,...n===IE?{letterSpacing:`${LD(v/m)}em`}:{},..._,...c}),y={h1:p(r,96,1.167,-1.5),h2:p(r,60,1.2,-.5),h3:p(s,48,1.167,0),h4:p(s,34,1.235,.25),h5:p(s,24,1.334,0),h6:p(a,20,1.6,.15),subtitle1:p(s,16,1.75,.15),subtitle2:p(a,14,1.57,.1),body1:p(s,16,1.5,.15),body2:p(s,14,1.43,.15),button:p(a,14,1.75,.4,LE),caption:p(s,12,1.66,.4),overline:p(s,12,2.66,1,LE),inherit:{fontFamily:"inherit",fontWeight:"inherit",fontSize:"inherit",lineHeight:"inherit",letterSpacing:"inherit"}};return Ze({htmlFontSize:l,pxToRem:f,fontFamily:n,fontSize:i,fontWeightLight:r,fontWeightRegular:s,fontWeightMedium:a,fontWeightBold:o,...y},d,{clone:!1})}function je(...t){return[`${t[0]}px ${t[1]}px ${t[2]}px ${t[3]}px rgba(0,0,0,${.2})`,`${t[4]}px ${t[5]}px ${t[6]}px ${t[7]}px rgba(0,0,0,${.14})`,`${t[8]}px ${t[9]}px ${t[10]}px ${t[11]}px rgba(0,0,0,${.12})`].join(",")}var ID=["none",je(0,2,1,-1,0,1,1,0,0,1,3,0),je(0,3,1,-2,0,2,2,0,0,1,5,0),je(0,3,3,-2,0,3,4,0,0,1,8,0),je(0,2,4,-1,0,4,5,0,0,1,10,0),je(0,3,5,-1,0,5,8,0,0,1,14,0),je(0,3,5,-1,0,6,10,0,0,1,18,0),je(0,4,5,-2,0,7,10,1,0,2,16,1),je(0,5,5,-3,0,8,10,1,0,3,14,2),je(0,5,6,-3,0,9,12,1,0,3,16,2),je(0,6,6,-3,0,10,14,1,0,4,18,3),je(0,6,7,-4,0,11,15,1,0,4,20,3),je(0,7,8,-4,0,12,17,2,0,5,22,4),je(0,7,8,-4,0,13,19,2,0,5,24,4),je(0,7,9,-4,0,14,21,2,0,5,26,4),je(0,8,9,-5,0,15,22,2,0,6,28,5),je(0,8,10,-5,0,16,24,2,0,6,30,5),je(0,8,11,-5,0,17,26,2,0,6,32,5),je(0,9,11,-5,0,18,28,2,0,7,34,6),je(0,9,12,-6,0,19,29,2,0,7,36,6),je(0,10,13,-6,0,20,31,3,0,8,38,7),je(0,10,13,-6,0,21,33,3,0,8,40,7),je(0,10,14,-6,0,22,35,3,0,8,42,7),je(0,11,14,-7,0,23,36,3,0,9,44,8),je(0,11,15,-7,0,24,38,3,0,9,46,8)],UE=ID;var UD=["all"],BD={},zD={easeInOut:"cubic-bezier(0.4, 0, 0.2, 1)",easeOut:"cubic-bezier(0.0, 0, 0.2, 1)",easeIn:"cubic-bezier(0.4, 0, 1, 1)",sharp:"cubic-bezier(0.4, 0, 0.6, 1)"},FD={shortest:150,shorter:200,short:250,standard:300,complex:375,enteringScreen:225,leavingScreen:195};function BE(t){return`${Math.round(t)}ms`}function VD(t){if(!t)return 0;let e=t/36;return Math.min(Math.round((4+15*e**.25+e/5)*10),3e3)}function Ay(t){let e={...t};delete e.reducedMotion;let n={...zD,...e.easing},i={...FD,...e.duration},r=(a=UD,o=BD)=>{let{duration:l=i.standard,easing:c=n.easeInOut,delay:u=0,...d}=o;return(Array.isArray(a)?a:[a]).map(h=>`${h} ${typeof l=="string"?l:BE(l)} ${c} ${typeof u=="string"?u:BE(u)}`).join(",")},s=e.create??r;return{getAutoHeightDuration:VD,create:s,...e,easing:n,duration:i}}var GD={};function wy(t=GD){return{reducedMotion:"never",...t}}var HD={mobileStepper:1e3,fab:1050,speedDial:1050,appBar:1100,drawer:1200,modal:1300,snackbar:1400,tooltip:1500},zE=HD;function kD(t){return hi(t)||typeof t>"u"||typeof t=="string"||typeof t=="boolean"||typeof t=="number"||Array.isArray(t)}function _d(t={}){let e={...t};function n(i){let r=Object.entries(i);for(let s=0;s<r.length;s++){let[a,o]=r[s];!kD(o)||a.startsWith("unstable_")||a.startsWith("internal_")?delete i[a]:hi(o)&&(i[a]={...o},n(i[a]))}}return n(e),`import { unstable_createBreakpoints as createBreakpoints, createTransitions } from '@mui/material/styles';

const theme = ${JSON.stringify(e,null,2)};

theme.breakpoints = createBreakpoints(theme.breakpoints || {});
theme.motion = { reducedMotion: 'never', ...theme.motion };
theme.transitions = createTransitions(theme.transitions || {});

export default theme;`}function FE(t){return typeof t=="number"?`${(t*100).toFixed(0)}%`:`calc((${t}) * 100%)`}var WD=t=>{if(!Number.isNaN(+t))return+t;let e=t.match(/\d*\.?\d+/g);if(!e)return 0;let n=0;for(let i=0;i<e.length;i+=1)n+=+e[i];return n};function VE(t){return t.startsWith("hsl")?nu(t):t}function XD(t,e,n=""){let i=n.trim();if(i&&!i.startsWith("color("))try{let r=dy(VE(i));if(r.split(" ").length===3&&!r.includes("NaN"))return`var(--${e}Channel, ${r})`}catch{}return`var(--${e}Channel)`}function qD(t){Object.assign(t,{alpha(e,n){let i=this||t;if(i.colorSpace)return`oklch(from ${e} l c h / ${typeof n=="string"?`calc(${n})`:n})`;if(i.vars){let r=typeof n=="string"?`calc(${n})`:n;return e.startsWith("color(")?e.replace(/\s*(?:\/[^)]*)?\)$/,` / ${r})`):`rgba(${e.includes("var(")?e.replace(/var\(--([^,\s)]+)(?:,((?:[^()]|\([^()]*\))+)\)|(?:,[^)]+)?\)+)/g,XD):gs(VE(e))} / ${r})`}return py(e,WD(n))},lighten(e,n){let i=this||t;return i.colorSpace?`color-mix(in ${i.colorSpace}, ${e}, #fff ${FE(n)})`:il(e,n)},darken(e,n){let i=this||t;return i.colorSpace?`color-mix(in ${i.colorSpace}, ${e}, #000 ${FE(n)})`:nl(e,n)}})}function YD(t={},...e){let{breakpoints:n,mixins:i={},spacing:r,palette:s={},motion:a={},transitions:o={},typography:l={},shape:c,colorSpace:u,...d}=t;if(t.vars&&t.generateThemeVars===void 0)throw new Error(gn(22));let h=Ea({...s,colorSpace:u}),f=ga(t),p=Ze(f,{mixins:Ey(f.breakpoints,i),palette:h,shadows:UE.slice(),typography:lu(h,l),motion:wy(a),transitions:Ay(o),zIndex:{...zE}});return p=Ze(p,d),p=e.reduce((y,S)=>Ze(y,S),p),delete p.transitions.reducedMotion,vd(p,p.focusVisible,p.palette.primary.main),p.unstable_sxConfig={...gr,...d?.unstable_sxConfig},p.unstable_sx=function(S){return di({sx:S,theme:this})},p.toRuntimeSource=_d,p.applyFocusVisible=OE,qD(p),p}var cu=YD;function Cy(t){let e;return t<1?e=5.11916*t**2:e=4.5*Math.log(t+1)+2,Math.round(e*10)/1e3}var ZD=[...Array(25)].map((t,e)=>{if(e===0)return"none";let n=Cy(e);return`linear-gradient(rgba(255 255 255 / ${n}), rgba(255 255 255 / ${n}))`});function Ry(t){return{inputPlaceholder:t==="dark"?.5:.42,inputUnderline:t==="dark"?.7:.42,switchTrackDisabled:t==="dark"?.2:.12,switchTrack:t==="dark"?.3:.38}}function Ny(t){return t==="dark"?ZD:[]}function Dy(t){let{palette:e={mode:"light"},opacity:n,overlays:i,colorSpace:r,...s}=t,a=Ea({...e,colorSpace:r});return{palette:a,opacity:{...Ry(a.mode),...n},overlays:i||Ny(a.mode),...s}}function Py(t){return t[0]==="motion"||t[0]==="focusVisible"||t[0]==="unstable_focusVisibleInsetOverrides"||!!t[0].match(/(cssVarPrefix|colorSchemeSelector|modularCssLayers|rootSelector|typography|mixins|breakpoints|direction|transitions)/)||!!t[0].match(/sxConfig$/)||t[0]==="palette"&&!!t[1]?.match(/(mode|contrastThreshold|tonalOffset)/)}var jD=t=>[...[...Array(25)].map((e,n)=>`--${t?`${t}-`:""}overlays-${n}`),`--${t?`${t}-`:""}palette-AppBar-darkBg`,`--${t?`${t}-`:""}palette-AppBar-darkColor`],GE=jD;var HE=t=>(e,n)=>{let i=t.rootSelector||":root",r=t.colorSchemeSelector,s=r;if(r==="class"&&(s=".%s"),r==="data"&&(s="[data-%s]"),r?.startsWith("data-")&&!r.includes("%s")&&(s=`[${r}="%s"]`),t.defaultColorScheme===e){if(e==="dark"){let a={};return GE(t.cssVarPrefix).forEach(o=>{a[o]=n[o],delete n[o]}),s==="media"?{[i]:n,"@media (prefers-color-scheme: dark)":{[i]:a}}:s?{[s.replace("%s",e)]:a,[`${i}, ${s.replace("%s",e)}`]:n}:{[i]:{...n,...a}}}if(s&&s!=="media")return`${i}, ${s.replace("%s",String(e))}`}else if(e){if(s==="media")return{[`@media (prefers-color-scheme: ${String(e)})`]:{[i]:n}};if(s)return s.replace("%s",String(e))}return i};function KD(t,e){e.forEach(n=>{t[n]||(t[n]={})})}function P(t,e,n){!t[e]&&n&&(t[e]=n)}function uu(t){return typeof t!="string"||!t.startsWith("hsl")?t:nu(t)}function Xi(t,e){`${e}Channel`in t||(t[`${e}Channel`]=gs(uu(t[e]),`MUI: Can't create \`palette.${e}Channel\` because \`palette.${e}\` is not one of these formats: #nnn, #nnnnnn, rgb(), rgba(), hsl(), hsla(), color().
To suppress this warning, you need to explicitly provide the \`palette.${e}Channel\` as a string (in rgb format, for example "12 12 12") or undefined if you want to remove the channel token.`))}function kE(t,e){Object.keys(e).forEach(n=>{`${n}Channel`in e||delete t[`${n}Channel`]})}function $D(t){return typeof t=="number"?`${t}px`:typeof t=="string"||typeof t=="function"||Array.isArray(t)?t:"8px"}var qi=t=>{try{return t()}catch{}},JD=(t="mui")=>md(t);function Oy(t,e,n,i,r){if(!n)return;n=n===!0?{}:n;let s=r==="dark"?"dark":"light";if(!i){e[r]=Dy({...n,palette:{mode:s,...n?.palette},colorSpace:t});return}let{palette:a,...o}=cu({...i,palette:{mode:s,...n?.palette},colorSpace:t});return e[r]={...n,palette:a,opacity:{...Ry(s),...n?.opacity},overlays:n?.overlays||Ny(s)},o}function Ly(t={},...e){let{colorSchemes:n={light:!0},defaultColorScheme:i,disableCssColorScheme:r=!1,cssVarPrefix:s="mui",nativeColor:a=!1,shouldSkipGeneratingVar:o=Py,colorSchemeSelector:l=n.light&&n.dark?"media":void 0,rootSelector:c=":root",...u}=t,d=Object.keys(n)[0],h=i||(n.light&&d!=="light"?"light":d),f=JD(s),{[h]:p,light:y,dark:S,...m}=n,g={...m},v=p;if((h==="dark"&&!("dark"in n)||h==="light"&&!("light"in n))&&(v=!0),!v)throw new Error(gn(21,h));let _;a&&(_="oklch");let b=Oy(_,g,v,u,h);y&&!g.light&&Oy(_,g,y,void 0,"light"),S&&!g.dark&&Oy(_,g,S,void 0,"dark");let A=e.map(B=>{if(!B?.palette)return B;let{palette:x,...I}=B,w=Ze(g[h].palette,x);return kE(w,x),Object.keys(x).forEach(V=>{x[V]&&typeof x[V]=="object"&&kE(w[V],x[V])}),g[h].palette=w,I}),M={defaultColorScheme:h,...b,cssVarPrefix:s,colorSchemeSelector:l,rootSelector:c,getCssVar:f,colorSchemes:g,font:{...xd(b.typography),...b.font},spacing:$D(u.spacing)};Object.keys(M.colorSchemes).forEach(B=>{let x=M.colorSchemes[B].palette,I=V=>{let X=V.split("-"),re=X[1],le=X[2];return f(V,x[re][le])};x.mode==="light"&&(P(x.common,"background","#fff"),P(x.common,"onBackground","#000")),x.mode==="dark"&&(P(x.common,"background","#000"),P(x.common,"onBackground","#fff")),a||Xi(x.text,"primary");function w(V,X,re){if(_){let le;return V===ys&&(le=`transparent ${((1-re)*100).toFixed(0)}%`),V===Ee&&(le=`#000 ${(re*100).toFixed(0)}%`),V===Ae&&(le=`#fff ${(re*100).toFixed(0)}%`),`color-mix(in ${_}, ${X}, ${le})`}return V(X,re)}if(KD(x,["Alert","AppBar","Avatar","Button","Chip","FilledInput","Input","LinearProgress","Skeleton","Slider","SnackbarContent","SpeedDialAction","StepConnector","StepContent","Switch","TableCell","Tooltip"]),x.mode==="light"){P(x.Alert,"errorColor",w(Ee,a?f("palette-error-light"):x.error.light,.6)),P(x.Alert,"infoColor",w(Ee,a?f("palette-info-light"):x.info.light,.6)),P(x.Alert,"successColor",w(Ee,a?f("palette-success-light"):x.success.light,.6)),P(x.Alert,"warningColor",w(Ee,a?f("palette-warning-light"):x.warning.light,.6)),P(x.Alert,"errorFilledBg",I("palette-error-main")),P(x.Alert,"infoFilledBg",I("palette-info-main")),P(x.Alert,"successFilledBg",I("palette-success-main")),P(x.Alert,"warningFilledBg",I("palette-warning-main")),P(x.Alert,"errorFilledColor",qi(()=>x.getContrastText(x.error.main))),P(x.Alert,"infoFilledColor",qi(()=>x.getContrastText(x.info.main))),P(x.Alert,"successFilledColor",qi(()=>x.getContrastText(x.success.main))),P(x.Alert,"warningFilledColor",qi(()=>x.getContrastText(x.warning.main))),P(x.Alert,"errorStandardBg",w(Ae,a?f("palette-error-light"):x.error.light,.9)),P(x.Alert,"infoStandardBg",w(Ae,a?f("palette-info-light"):x.info.light,.9)),P(x.Alert,"successStandardBg",w(Ae,a?f("palette-success-light"):x.success.light,.9)),P(x.Alert,"warningStandardBg",w(Ae,a?f("palette-warning-light"):x.warning.light,.9)),P(x.Alert,"errorIconColor",I("palette-error-main")),P(x.Alert,"infoIconColor",I("palette-info-main")),P(x.Alert,"successIconColor",I("palette-success-main")),P(x.Alert,"warningIconColor",I("palette-warning-main")),P(x.AppBar,"defaultBg",I("palette-grey-100")),P(x.Avatar,"defaultBg",I("palette-grey-400")),P(x.Button,"inheritContainedBg",I("palette-grey-300")),P(x.Button,"inheritContainedHoverBg",I("palette-grey-A100")),P(x.Chip,"defaultBorder",I("palette-grey-400")),P(x.Chip,"defaultAvatarColor",I("palette-common-black")),P(x.Chip,"defaultIconColor",I("palette-grey-700")),P(x.FilledInput,"bg","rgba(0, 0, 0, 0.06)"),P(x.FilledInput,"hoverBg","rgba(0, 0, 0, 0.09)"),P(x.FilledInput,"disabledBg","rgba(0, 0, 0, 0.12)"),P(x.Input,"autofillWebkitBoxShadow","none"),P(x.LinearProgress,"primaryBg",w(Ae,a?f("palette-primary-main"):x.primary.main,.62)),P(x.LinearProgress,"secondaryBg",w(Ae,a?f("palette-secondary-main"):x.secondary.main,.62)),P(x.LinearProgress,"errorBg",w(Ae,a?f("palette-error-main"):x.error.main,.62)),P(x.LinearProgress,"infoBg",w(Ae,a?f("palette-info-main"):x.info.main,.62)),P(x.LinearProgress,"successBg",w(Ae,a?f("palette-success-main"):x.success.main,.62)),P(x.LinearProgress,"warningBg",w(Ae,a?f("palette-warning-light"):x.warning.main,.62)),P(x.Skeleton,"bg",_?w(ys,a?f("palette-text-primary"):x.text.primary,.11):`rgba(${I("palette-text-primaryChannel")} / 0.11)`),P(x.Slider,"primaryTrack",w(Ae,a?f("palette-primary-main"):x.primary.main,.62)),P(x.Slider,"secondaryTrack",w(Ae,a?f("palette-secondary-main"):x.secondary.main,.62)),P(x.Slider,"errorTrack",w(Ae,a?f("palette-error-main"):x.error.main,.62)),P(x.Slider,"infoTrack",w(Ae,a?f("palette-info-main"):x.info.main,.62)),P(x.Slider,"successTrack",w(Ae,a?f("palette-success-main"):x.success.main,.62)),P(x.Slider,"warningTrack",w(Ae,a?f("palette-warning-main"):x.warning.main,.62));let V=_?w(Ee,a?f("palette-background-default"):x.background.default,.6825):iu(x.background.default,.8);P(x.SnackbarContent,"bg",V),P(x.SnackbarContent,"color",qi(()=>_?gd.text.primary:x.getContrastText(V))),P(x.SpeedDialAction,"fabHoverBg",iu(x.background.paper,.15)),P(x.StepConnector,"border",I("palette-grey-400")),P(x.StepContent,"border",I("palette-grey-400")),P(x.Switch,"defaultColor",I("palette-common-white")),P(x.Switch,"defaultDisabledColor",I("palette-grey-100")),P(x.Switch,"primaryDisabledColor",w(Ae,a?f("palette-primary-main"):x.primary.main,.62)),P(x.Switch,"secondaryDisabledColor",w(Ae,a?f("palette-secondary-main"):x.secondary.main,.62)),P(x.Switch,"errorDisabledColor",w(Ae,a?f("palette-error-main"):x.error.main,.62)),P(x.Switch,"infoDisabledColor",w(Ae,a?f("palette-info-main"):x.info.main,.62)),P(x.Switch,"successDisabledColor",w(Ae,a?f("palette-success-main"):x.success.main,.62)),P(x.Switch,"warningDisabledColor",w(Ae,a?f("palette-warning-main"):x.warning.main,.62)),P(x.TableCell,"border",w(Ae,a?`oklch(from ${f("palette-divider")} l c h / 1)`:ys(x.divider,1),.88)),P(x.Tooltip,"bg",w(ys,a?f("palette-grey-700"):x.grey[700],.92))}if(x.mode==="dark"){P(x.Alert,"errorColor",w(Ae,a?f("palette-error-light"):x.error.light,.6)),P(x.Alert,"infoColor",w(Ae,a?f("palette-info-light"):x.info.light,.6)),P(x.Alert,"successColor",w(Ae,a?f("palette-success-light"):x.success.light,.6)),P(x.Alert,"warningColor",w(Ae,a?f("palette-warning-light"):x.warning.light,.6)),P(x.Alert,"errorFilledBg",I("palette-error-dark")),P(x.Alert,"infoFilledBg",I("palette-info-dark")),P(x.Alert,"successFilledBg",I("palette-success-dark")),P(x.Alert,"warningFilledBg",I("palette-warning-dark")),P(x.Alert,"errorFilledColor",qi(()=>x.getContrastText(x.error.dark))),P(x.Alert,"infoFilledColor",qi(()=>x.getContrastText(x.info.dark))),P(x.Alert,"successFilledColor",qi(()=>x.getContrastText(x.success.dark))),P(x.Alert,"warningFilledColor",qi(()=>x.getContrastText(x.warning.dark))),P(x.Alert,"errorStandardBg",w(Ee,a?f("palette-error-light"):x.error.light,.9)),P(x.Alert,"infoStandardBg",w(Ee,a?f("palette-info-light"):x.info.light,.9)),P(x.Alert,"successStandardBg",w(Ee,a?f("palette-success-light"):x.success.light,.9)),P(x.Alert,"warningStandardBg",w(Ee,a?f("palette-warning-light"):x.warning.light,.9)),P(x.Alert,"errorIconColor",I("palette-error-main")),P(x.Alert,"infoIconColor",I("palette-info-main")),P(x.Alert,"successIconColor",I("palette-success-main")),P(x.Alert,"warningIconColor",I("palette-warning-main")),P(x.AppBar,"defaultBg",I("palette-grey-900")),P(x.AppBar,"darkBg",I("palette-background-paper")),P(x.AppBar,"darkColor",I("palette-text-primary")),P(x.Avatar,"defaultBg",I("palette-grey-600")),P(x.Button,"inheritContainedBg",I("palette-grey-800")),P(x.Button,"inheritContainedHoverBg",I("palette-grey-700")),P(x.Chip,"defaultBorder",I("palette-grey-700")),P(x.Chip,"defaultAvatarColor",I("palette-common-white")),P(x.Chip,"defaultIconColor",I("palette-grey-300")),P(x.FilledInput,"bg","rgba(255, 255, 255, 0.09)"),P(x.FilledInput,"hoverBg","rgba(255, 255, 255, 0.13)"),P(x.FilledInput,"disabledBg","rgba(255, 255, 255, 0.12)"),P(x.Input,"autofillWebkitBoxShadow","0 0 0 100px #266798 inset"),P(x.LinearProgress,"primaryBg",w(Ee,a?f("palette-primary-main"):x.primary.main,.5)),P(x.LinearProgress,"secondaryBg",w(Ee,a?f("palette-secondary-main"):x.secondary.main,.5)),P(x.LinearProgress,"errorBg",w(Ee,a?f("palette-error-main"):x.error.main,.5)),P(x.LinearProgress,"infoBg",w(Ee,a?f("palette-info-main"):x.info.main,.5)),P(x.LinearProgress,"successBg",w(Ee,a?f("palette-success-main"):x.success.main,.5)),P(x.LinearProgress,"warningBg",w(Ee,a?f("palette-warning-main"):x.warning.main,.5)),P(x.Skeleton,"bg",_?w(ys,a?f("palette-text-primary"):x.text.primary,.13):`rgba(${I("palette-text-primaryChannel")} / 0.13)`),P(x.Slider,"primaryTrack",w(Ee,a?f("palette-primary-main"):x.primary.main,.5)),P(x.Slider,"secondaryTrack",w(Ee,a?f("palette-secondary-main"):x.secondary.main,.5)),P(x.Slider,"errorTrack",w(Ee,a?f("palette-error-main"):x.error.main,.5)),P(x.Slider,"infoTrack",w(Ee,a?f("palette-info-main"):x.info.main,.5)),P(x.Slider,"successTrack",w(Ee,a?f("palette-success-main"):x.success.main,.5)),P(x.Slider,"warningTrack",w(Ee,a?f("palette-warning-light"):x.warning.main,.5));let V=_?w(Ae,a?f("palette-background-default"):x.background.default,.985):iu(x.background.default,.98);P(x.SnackbarContent,"bg",V),P(x.SnackbarContent,"color",qi(()=>_?My.text.primary:x.getContrastText(V))),P(x.SpeedDialAction,"fabHoverBg",iu(x.background.paper,.15)),P(x.StepConnector,"border",I("palette-grey-600")),P(x.StepContent,"border",I("palette-grey-600")),P(x.Switch,"defaultColor",I("palette-grey-300")),P(x.Switch,"defaultDisabledColor",I("palette-grey-600")),P(x.Switch,"primaryDisabledColor",w(Ee,a?f("palette-primary-main"):x.primary.main,.55)),P(x.Switch,"secondaryDisabledColor",w(Ee,a?f("palette-secondary-main"):x.secondary.main,.55)),P(x.Switch,"errorDisabledColor",w(Ee,a?f("palette-error-main"):x.error.main,.55)),P(x.Switch,"infoDisabledColor",w(Ee,a?f("palette-info-main"):x.info.main,.55)),P(x.Switch,"successDisabledColor",w(Ee,a?f("palette-success-main"):x.success.main,.55)),P(x.Switch,"warningDisabledColor",w(Ee,a?f("palette-warning-light"):x.warning.main,.55)),P(x.TableCell,"border",w(Ee,a?`oklch(from ${f("palette-divider")} l c h / 1)`:ys(x.divider,1),.68)),P(x.Tooltip,"bg",w(ys,a?f("palette-grey-700"):x.grey[700],.92))}a||(Xi(x.background,"default"),Xi(x.background,"paper"),Xi(x.common,"background"),Xi(x.common,"onBackground"),Xi(x,"divider")),Object.keys(x).forEach(V=>{let X=x[V];V!=="tonalOffset"&&!a&&X&&typeof X=="object"&&(X.main&&P(x[V],"mainChannel",gs(uu(X.main))),X.light&&P(x[V],"lightChannel",gs(uu(X.light))),X.dark&&P(x[V],"darkChannel",gs(uu(X.dark))),X.contrastText&&P(x[V],"contrastTextChannel",gs(uu(X.contrastText))),V==="text"&&(Xi(x[V],"primary"),Xi(x[V],"secondary")),V==="action"&&(X.active&&Xi(x[V],"active"),X.selected&&Xi(x[V],"selected")))})}),M=A.reduce((B,x)=>Ze(B,x),M),vd(M,yd(t.focusVisible,e),f("palette-primary-main"));let T={prefix:s,disableCssColorScheme:r,shouldSkipGeneratingVar:o,getSelector:HE(M),enableContrastVars:a},{vars:N,generateThemeVars:C,generateStyleSheets:E}=Sy(M,T);return M.vars=N,Object.entries(M.colorSchemes[M.defaultColorScheme]).forEach(([B,x])=>{M[B]=x}),M.generateThemeVars=C,M.generateStyleSheets=E,M.generateSpacing=function(){return el(u.spacing,Vc(this))},M.getColorSchemeSelector=by(l),M.spacing=M.generateSpacing(),M.shouldSkipGeneratingVar=o,M.unstable_sxConfig={...gr,...u?.unstable_sxConfig},M.unstable_sx=function(x){return di({sx:x,theme:this})},M.internal_cache={},M.toRuntimeSource=_d,M}function WE(t,e,n){t.colorSchemes&&n&&(t.colorSchemes[e]={...n!==!0&&n,palette:Ea({...n===!0?{}:n.palette,mode:e})})}function xs(t={},...e){let{palette:n,cssVariables:i=!1,colorSchemes:r=n?void 0:{light:!0},defaultColorScheme:s=n?.mode,...a}=t,o=s||"light",l=r?.[o],c={...r,...n?{[o]:{...typeof l!="boolean"&&l,palette:n}}:void 0};if(i===!1){if(!("colorSchemes"in t))return cu(t,...e);let u=n;"palette"in t||c[o]&&(c[o]!==!0?u=c[o].palette:o==="dark"&&(u={mode:"dark"}));let d=cu({...t,palette:u},...e);if(d.defaultColorScheme=o,d.colorSchemes=c,d.palette.mode==="light"&&(d.colorSchemes.light={...c.light!==!0&&c.light,palette:d.palette},WE(d,"dark",c.dark)),d.palette.mode==="dark"&&(d.colorSchemes.dark={...c.dark!==!0&&c.dark,palette:d.palette},WE(d,"light",c.light)),d.focusVisible!=null&&d.focusVisible!==!1){let h=d.focusVisible,f=yd(t.focusVisible,e),p=f&&typeof f=="object"?f.outlineColor:void 0;if(!p||PE(t.focusVisible,e)&&p===d.palette.primary.main){let{outlineColor:y,...S}=h;h=S}Object.keys(d.colorSchemes).forEach(y=>{let S=d.colorSchemes?.[y]?.palette;S?.primary&&(d.colorSchemes[y].focusVisible=Ty(h,S.primary.main))})}return d}return!n&&!("light"in c)&&o==="light"&&(c.light=!0),Ly({...a,colorSchemes:c,defaultColorScheme:o,...typeof i!="boolean"&&i},...e)}var QD=xs(),Sd=QD;var Ln="$$material";function bd(){let t=tl(Sd);return t[Ln]||t}var rP=W(lt(),1);function tP(t){return t!=="ownerState"&&t!=="theme"&&t!=="sx"&&t!=="as"}var XE=tP;var nP=t=>XE(t)&&t!=="classes",Md=nP;var iP=ad({themeId:Ln,defaultTheme:Sd,rootShouldForwardProp:Md}),zt=iP;var sP=dd,_s=sP;var DH=W(se(),1);var aP=W(lt(),1);function _r(t){return yy(t)}var qE={transition:"none"};function YE(t,e){return t==="always"?e:t==="system"?{"@media (prefers-reduced-motion: reduce)":e}:null}var oP={},lP=["all"],cP={};function Td(t,e){let n=e??qE;return YE(t.motion?.reducedMotion,n)}function Ss(t,e=lP,n=cP){let i=t.transitions?.create?.(e,n),r=Td(t);if(i===void 0)return r??oP;let s={transition:i};return r?{...s,...r}:s}var Iy=rl;var Uy=W(se(),1);function uP(t){let e=Uy.useRef(t);return vr(()=>{e.current=t}),Uy.useRef((...n)=>(0,e.current)(...n)).current}var By=uP;var gi=By;var ul=W(se(),1);function Ed(...t){let e=ul.useRef(void 0),n=ul.useCallback(i=>{let r=t.map(s=>{if(s==null)return null;if(typeof s=="function"){let a=s,o=a(i);return typeof o=="function"?o:()=>{a(null)}}return s.current=i,()=>{s.current=null}});return()=>{r.forEach(s=>s?.())}},t);return ul.useMemo(()=>t.every(i=>i==null)?null:i=>{e.current&&(e.current(),e.current=void 0),i!=null&&(e.current=n(i))},t)}var zy=Ed;var Ms=W(se(),1);function fu(t){try{return t.matches(":focus-visible")}catch{}return!1}var bs=W(se(),1);var ZE=W(se(),1);function Fy(t){let{focusableWhenDisabled:e,disabled:n,composite:i=!1,tabIndex:r=0,isNativeButton:s}=t,a=i&&e!==!1,o=i&&e===!1;return ZE.useMemo(()=>{let c={onKeyDown(u){n&&e&&u.key!=="Tab"&&u.preventDefault()}};return i||(c.tabIndex=r,!s&&n&&(c.tabIndex=e?r:-1)),(s&&(e||a)||!s&&n)&&(c["aria-disabled"]=n),s&&(!e||o)&&(c.disabled=n),c},[i,n,e,a,o,s,r])}var fP={};function Vy(t){let{nativeButton:e,nativeButtonProp:n,internalNativeButton:i=e,allowInferredHostMismatch:r=!1,disabled:s,type:a,hasFormAction:o=!1,tabIndex:l=0,focusableWhenDisabled:c,stopEventPropagation:u=!1,onBeforeKeyDown:d,onBeforeKeyUp:h}=t,f=bs.useRef(null),p=c===!0,y=Fy({focusableWhenDisabled:p,disabled:s,isNativeButton:e,tabIndex:l}),S=bs.useCallback(()=>{let v=f.current;return v==null?e:v.tagName==="BUTTON"?!0:!!(v.tagName==="A"&&v.href)},[e]),m=bs.useMemo(()=>{let v=p?{}:{tabIndex:s?-1:l};return e?(v.type=a===void 0&&!o?"button":a,p||(v.disabled=s)):(v.role="button",!p&&s&&(v["aria-disabled"]=s)),p?{...v,...y}:v},[s,p,y,o,e,l,a]);return{getButtonProps:bs.useCallback((v=fP)=>{let{onClick:_,onKeyDown:b,onKeyUp:A,...M}=v;return{...m,...M,onClick:E=>{if(u&&E.stopPropagation(),s){E.preventDefault();return}_?.(E)},onKeyDown:E=>{if(p&&y.onKeyDown(E),!s&&(d?.(E),b?.(E),!(E.defaultMuiPrevented||E.target!==E.currentTarget||S()))){if(E.key===" "){E.preventDefault();return}E.key==="Enter"&&(E.preventDefault(),E.currentTarget.click())}},onKeyUp:E=>{s||(h?.(E),A?.(E),!E.defaultMuiPrevented&&E.target===E.currentTarget&&!S()&&E.key===" "&&!E.defaultPrevented&&E.currentTarget.click())}}},[m,s,p,y,S,d,h,u]),rootRef:f}}var Ad=W(se(),1);var KE=W(se(),1),jE={};function fl(t,e){let n=KE.useRef(jE);return n.current===jE&&(n.current=t(e)),n}var Gy=class t{ref={current:null};shouldMount=!1;mounted=null;didMount=!1;setShouldMount=null;static create(){return new t}static use(){let e=fl(t.create).current,[n,i]=Ad.useState(!1);return e.shouldMount=n,e.setShouldMount=i,Ad.useEffect(e.mountEffect,[n]),e}mount(){return this.mounted||(this.mounted=hP(),this.shouldMount=!0,this.setShouldMount(this.shouldMount)),this.mounted}mountEffect=()=>{this.shouldMount&&!this.didMount&&(this.ref.current!==null&&(this.didMount=!0),this.mounted.resolve())};start(...e){this.mount().then(()=>this.ref.current?.start(...e))}stop(...e){this.mount().then(()=>this.ref.current?.stop(...e))}pulsate(...e){this.mount().then(()=>this.ref.current?.pulsate(...e))}};function wd(){return Gy.use()}function hP(){let t,e,n=new Promise((i,r)=>{t=i,e=r});return n.resolve=t,n.reject=e,n}var nn=W(se(),1);var $E=W(se(),1),dP=[];function hl(t){$E.useEffect(t,dP)}var Hy=class t{static create(){return new t}currentId=null;start(e,n){this.clear(),this.currentId=setTimeout(()=>{this.currentId=null,n()},e)}clear=()=>{this.currentId!==null&&(clearTimeout(this.currentId),this.currentId=null)};disposeEffect=()=>this.clear};function dl(){let t=fl(Hy.create).current;return hl(t.disposeEffect),t}var Aa=W(se(),1);var ky=W(lt(),1);function pP(t){let{className:e,classes:n,pulsate:i=!1,rippleX:r,rippleY:s,rippleSize:a,in:o,onExited:l,timeout:c}=t,[u,d]=Aa.useState(!1),h=dl(),f=Aa.useRef(!1),p=Aa.useRef(l);p.current=l;let y=l!=null,S=dt(e,n.ripple,n.rippleVisible,i&&n.ripplePulsate),m={width:a,height:a,top:-(a/2)+s,left:-(a/2)+r},g=dt(n.child,u&&n.childLeaving,i&&n.childPulsate);return!o&&!u&&d(!0),Aa.useEffect(()=>{!o&&y?f.current||(f.current=!0,h.start(c,()=>{f.current=!1,p.current?.()})):(f.current=!1,h.clear())},[h,y,o,c]),(0,ky.jsx)("span",{className:S,style:m,children:(0,ky.jsx)("span",{className:g})})}var JE=pP;var mP=Wi("MuiTouchRipple",["root","ripple","rippleVisible","ripplePulsate","child","childLeaving","childPulsate"]),kt=mP;var pl=W(se(),1);var eA="(prefers-reduced-motion: reduce)",gP=0,yP="0ms",vP=()=>{},QE=()=>!1,xP=()=>!0,_P=()=>vP;function SP(t){let[e,n]=pl.useState(()=>({enabled:t,matches:t?null:!1})),i=e.matches;return e.enabled!==t&&(i=null,t||(i=!1)),vr(()=>{let r=o=>{n(l=>l.enabled===t&&l.matches===o?l:{enabled:t,matches:o})};if(!t){e.enabled&&r(!1);return}if(typeof window>"u"||typeof window.matchMedia!="function"){r(!1);return}let s=window.matchMedia(eA),a=()=>{r(s.matches)};return a(),s.addEventListener("change",a),()=>{s.removeEventListener("change",a)}},[t,e.enabled]),i}var bP={...pl},tA=bP.useSyncExternalStore;function MP(t){let e=t?xP:QE,[n,i]=pl.useMemo(()=>{if(!t||typeof window>"u"||typeof window.matchMedia!="function")return[QE,_P];let r=window.matchMedia(eA);return[()=>r.matches,s=>(r.addEventListener("change",s),()=>{r.removeEventListener("change",s)})]},[t]);return tA(i,n,e)}var TP=tA!==void 0?MP:SP;function Wy(t,e){let n=TP(!e&&t==="system"),i=!e&&(t==="always"||t==="system"&&n!==!1);return pl.useMemo(()=>({shouldReduceMotion:i,getTransitionTiming(r){return i?{duration:gP,delay:yP}:r}}),[i])}var qy=W(lt(),1),Yy=550,EP=80,Cd={},nA=[],AP=()=>{};function Xy(t,e){let n=new Set(e),i=new Map,r=[];for(let a of t)n.has(a)?r.length>0&&(i.set(a,r),r=[]):r.push(a);let s=[];for(let a of e){let o=i.get(a);o&&s.push(...o),s.push(a)}return s.push(...r),s}function wP({event:t,element:e,center:n}){let i=e?e.getBoundingClientRect():{width:0,height:0,left:0,top:0},r,s;if(n||t===void 0||t.clientX===0&&t.clientY===0||!t.clientX&&!t.touches)r=Math.round(i.width/2),s=Math.round(i.height/2);else{let{clientX:o,clientY:l}=t.touches&&t.touches.length>0?t.touches[0]:t;r=Math.round(o-i.left),s=Math.round(l-i.top)}let a;if(n)a=Math.sqrt((2*i.width**2+i.height**2)/3),a%2===0&&(a+=1);else{let o=Math.max(Math.abs((e?e.clientWidth:0)-r),r)*2+2,l=Math.max(Math.abs((e?e.clientHeight:0)-s),s)*2+2;a=Math.sqrt(o**2+l**2)}return{rippleX:r,rippleY:s,rippleSize:a}}var CP=Hi`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`,RP=Hi`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`,NP=Hi`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`;function DP(t){if(t.motion.reducedMotion==="always")return null;let e=Gi`
    &.${kt.rippleVisible} {
      animation-name: ${CP};
      animation-duration: ${Yy}ms;
      animation-timing-function: ${t.transitions.easing.easeInOut};
    }

    &.${kt.ripplePulsate} {
      animation-duration: ${t.transitions.duration.shorter}ms;
    }

    & .${kt.childLeaving} {
      animation-name: ${RP};
      animation-duration: ${Yy}ms;
      animation-timing-function: ${t.transitions.easing.easeInOut};
    }

    & .${kt.childPulsate} {
      animation-name: ${NP};
      animation-duration: 2500ms;
      animation-timing-function: ${t.transitions.easing.easeInOut};
      animation-iteration-count: infinite;
      animation-delay: 200ms;
    }
  `;return t.motion.reducedMotion==="system"?Gi`
      @media (prefers-reduced-motion: no-preference) {
        ${e}
      }
    `:e}var PP=zt("span",{name:"MuiTouchRipple",slot:"Root"})({overflow:"hidden",pointerEvents:"none",position:"absolute",zIndex:0,top:0,right:0,bottom:0,left:0,borderRadius:"inherit"}),OP=zt(JE,{name:"MuiTouchRipple",slot:"Ripple"})`
  opacity: 0;
  position: absolute;

  &.${kt.rippleVisible} {
    opacity: 0.3;
    transform: scale(1);
  }

  /*
   * Order matters: 'child', 'childLeaving' and 'childPulsate' apply to the same
   * element with equal specificity, so the later rule wins. 'child' must come
   * before 'childLeaving' so the leaving 'opacity: 0' takes precedence. A focus
   * (pulsate) ripple keeps 'pulsateKeyframe' (no opacity animation) on exit, so
   * it relies on this static 'opacity: 0' to disappear on blur instead of
   * lingering until removal.
   */
  & .${kt.child} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${kt.childLeaving} {
    opacity: 0;
  }

  & .${kt.childPulsate} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
  }

  ${({theme:t})=>DP(t)}
`,LP=nn.forwardRef(function(e,n){let i=_r({props:e,name:"MuiTouchRipple"}),r=bd(),s=Wy(r.motion.reducedMotion,!1),{center:a=!1,classes:o=Cd,className:l,...c}=i,[u,d]=nn.useState({items:nA,order:nA}),h=u.items,f=nn.useRef(0),p=nn.useRef(null),y=nn.useRef(!1);hl(()=>(y.current=!0,()=>{y.current=!1})),nn.useEffect(()=>{p.current&&(p.current(),p.current=null)},[h]);let S=nn.useRef(!1),m=dl(),g=nn.useRef(null),v=nn.useRef(null),_=gi(E=>{y.current&&d(B=>{let x=B.items.filter(w=>w.key!==E),I=Xy(B.order.filter(w=>w!==E),x.filter(w=>!w.exiting).map(w=>w.key));return{items:x,order:I}})}),b=gi(E=>{let{pulsate:B,rippleX:x,rippleY:I,rippleSize:w,cb:V}=E,X=f.current;f.current+=1,d(re=>{let le=[...re.items,{key:X,pulsate:B,rippleX:x,rippleY:I,rippleSize:w,exiting:!1}];return{items:le,order:Xy(re.order,le.filter(Le=>!Le.exiting).map(Le=>Le.key))}}),p.current=V}),A=gi((E=Cd,B=Cd,x=AP)=>{let{pulsate:I=!1,center:w=a||B.pulsate,fakeElement:V=!1}=B;if(E?.type==="mousedown"&&S.current){S.current=!1;return}E?.type==="touchstart"&&(S.current=!0);let X=V?null:v.current,{rippleX:re,rippleY:le,rippleSize:Le}=wP({event:E,element:X,center:w});E?.touches?g.current===null&&(g.current=()=>{b({pulsate:I,rippleX:re,rippleY:le,rippleSize:Le,cb:x})},m.start(EP,()=>{g.current&&(g.current(),g.current=null)})):b({pulsate:I,rippleX:re,rippleY:le,rippleSize:Le,cb:x})}),M=gi(()=>{A(Cd,{pulsate:!0})}),T=gi((E,B)=>{if(m.clear(),E?.type==="touchend"&&g.current){g.current(),g.current=null,m.start(0,()=>{T(E,B)});return}g.current=null,d(x=>{let I=x.items.findIndex(V=>!V.exiting);if(I===-1)return x;let w=x.items.slice();return w[I]={...w[I],exiting:!0},{items:w,order:Xy(x.order,w.filter(V=>!V.exiting).map(V=>V.key))}}),p.current=B});nn.useImperativeHandle(n,()=>({pulsate:M,start:A,stop:T}),[M,A,T]);let N=new Map(h.map(E=>[E.key,E])),C=u.order.map(E=>N.get(E)).filter(Boolean);return(0,qy.jsx)(PP,{className:dt(kt.root,o.root,l),ref:v,...c,children:C.map(E=>(0,qy.jsx)(OP,{classes:{ripple:dt(o.ripple,kt.ripple),rippleVisible:dt(o.rippleVisible,kt.rippleVisible),ripplePulsate:dt(o.ripplePulsate,kt.ripplePulsate),child:dt(o.child,kt.child),childLeaving:dt(o.childLeaving,kt.childLeaving),childPulsate:dt(o.childPulsate,kt.childPulsate)},timeout:s.shouldReduceMotion?0:Yy,pulsate:E.pulsate,rippleX:E.rippleX,rippleY:E.rippleY,rippleSize:E.rippleSize,in:!E.exiting,onExited:()=>_(E.key)},E.key))})}),iA=LP;function rA(t){return ki("MuiButtonBase",t)}var IP=Wi("MuiButtonBase",["root","disabled","focusVisible"]),Zy=IP;var Rd=W(lt(),1),UP=t=>{let{disabled:e,focusVisible:n,focusVisibleClassName:i,suppressFocusVisible:r,classes:s}=t,o=us({root:["root",e&&"disabled",n&&!r&&"focusVisible"]},rA,s);return n&&!r&&i&&(o.root+=` ${i}`),o},BP=zt("button",{name:"MuiButtonBase",slot:"Root"})(_s(({theme:t})=>({display:"inline-flex",alignItems:"center",justifyContent:"center",position:"relative",boxSizing:"border-box",WebkitTapHighlightColor:"transparent",backgroundColor:"transparent",outline:0,border:0,margin:0,borderRadius:0,padding:0,cursor:"pointer",userSelect:"none",verticalAlign:"middle",MozAppearance:"none",WebkitAppearance:"none",textDecoration:"none",color:"inherit","&::-moz-focus-inner":{borderStyle:"none"},[`&.${Zy.disabled}`]:{pointerEvents:"none",cursor:"default"},"@media print":{colorAdjust:"exact"},variants:[{props:{internalDisabledThemeFocusVisible:!1},style:t.focusVisible&&{[`&.${Zy.focusVisible}`]:t.focusVisible}}]}))),zP=Ms.forwardRef(function(e,n){let i=_r({props:e,name:"MuiButtonBase"}),{action:r,centerRipple:s=!1,children:a,className:o,component:l="button",disabled:c=!1,disableRipple:u=!1,disableTouchRipple:d=!1,focusRipple:h=!1,focusVisibleClassName:f,focusableWhenDisabled:p,suppressFocusVisible:y=!1,internalNativeButton:S,internalDisabledThemeFocusVisible:m=!1,LinkComponent:g="a",nativeButton:v,onBlur:_,onClick:b,onContextMenu:A,onDragLeave:M,onFocus:T,onFocusVisible:N,onKeyDown:C,onKeyUp:E,onMouseDown:B,onMouseLeave:x,onMouseUp:I,onTouchEnd:w,onTouchMove:V,onTouchStart:X,tabIndex:re=0,TouchRippleProps:le,touchRippleRef:Le,type:nt,..._t}=i,ce=!!(_t.href||_t.to),gt=!!_t.formAction,Me=l;Me==="button"&&ce&&(Me=g);let We=typeof Me=="string"?Me==="button":S??!1,zn=v??We,me=wd(),qt=zy(me.ref,Le),[ct,sn]=Ms.useState(!1);(c||y)&&ct&&sn(!1);let an=gi(Y=>{h&&!Y.repeat&&ct&&Y.key===" "&&me.stop(Y,()=>{me.start(Y)})}),bi=gi(Y=>{h&&Y.key===" "&&ct&&!Y.defaultPrevented&&me.stop(Y,()=>{me.pulsate(Y)})}),{getButtonProps:Mi,rootRef:_n}=Vy({nativeButton:zn,nativeButtonProp:v,internalNativeButton:We,allowInferredHostMismatch:ce||typeof Me=="string",disabled:c,type:nt,hasFormAction:gt,tabIndex:re,onBeforeKeyDown:an,onBeforeKeyUp:bi}),{onClick:Nr,onKeyDown:Dr,onKeyUp:D,...L}=Mi({onClick:b,onKeyDown:C,onKeyUp:E});Ms.useImperativeHandle(r,()=>({focusVisible:()=>{sn(!0),_n.current.focus()}}),[_n]);let z=me.shouldMount&&!u&&!c;Ms.useEffect(()=>{ct&&h&&!u&&me.pulsate()},[u,h,ct,me]);let F=Sr(me,"start",B,d),U=Sr(me,"stop",A,d),K=Sr(me,"stop",M,d),q=Sr(me,"stop",I,d),ee=Sr(me,"stop",Y=>{ct&&Y.preventDefault(),x&&x(Y)},d),Ie=Sr(me,"start",X,d),Z=Sr(me,"stop",w,d),ie=Sr(me,"stop",V,d),j=Sr(me,"stop",Y=>{fu(Y.target)||sn(!1),_&&_(Y)},!1),J=gi(Y=>{_n.current||(_n.current=Y.currentTarget),!y&&fu(Y.target)&&(sn(!0),N&&N(Y)),T&&T(Y)}),Ce={};ce&&(Ce.tabIndex=c?-1:re,c&&(Ce["aria-disabled"]=c),Ce.type=nt);let k=zy(n,_n),H={...i,centerRipple:s,component:l,disabled:c,disableRipple:u,disableTouchRipple:d,focusRipple:h,suppressFocusVisible:y,tabIndex:re,focusVisible:ct,internalDisabledThemeFocusVisible:m},te=UP(H);return(0,Rd.jsxs)(BP,{as:Me,className:dt(te.root,o),ownerState:H,onBlur:j,onClick:Nr,onContextMenu:U,onFocus:J,onKeyDown:Dr,onKeyUp:D,onMouseDown:F,onMouseLeave:ee,onMouseUp:q,onDragLeave:K,onTouchEnd:Z,onTouchMove:ie,onTouchStart:Ie,ref:k,...ce?Ce:L,..._t,children:[a,z?(0,Rd.jsx)(iA,{ref:qt,center:s,...le}):null]})});function Sr(t,e,n,i=!1){return gi(r=>(n&&n(r),i||t[e](r),!0))}var jy=zP;var aA=W(se(),1);function FP(t){return typeof t.main=="string"}function VP(t,e=[]){if(!FP(t))return!1;for(let n of e)if(!t.hasOwnProperty(n)||typeof t[n]!="string")return!1;return!0}function hu(t=[]){return([,e])=>e&&VP(e,t)}function sA(t){return ki("MuiCircularProgress",t)}var l6=Wi("MuiCircularProgress",["root","determinate","indeterminate","colorPrimary","colorSecondary","svg","track","circle","circleDisableShrink"]);var ml=W(lt(),1),yi=44;var Ky=Hi`
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
`,$y=Hi`
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0;
  }

  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }

  100% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: -126px;
  }
`,GP=typeof Ky!="string"?Gi`
        animation: ${Ky} 1.4s linear infinite;
      `:null,HP=typeof $y!="string"?Gi`
        animation: ${$y} 1.4s ease-in-out infinite;
      `:null,kP=t=>{let{classes:e,variant:n,color:i,disableShrink:r}=t,s={root:["root",n,`color${fs(i)}`],svg:["svg"],track:["track"],circle:["circle",r&&"circleDisableShrink"]};return us(s,sA,e)},WP=zt("span",{name:"MuiCircularProgress",slot:"Root",overridesResolver:(t,e)=>{let{ownerState:n}=t;return[e.root,e[n.variant],e[`color${fs(n.color)}`]]}})(_s(({theme:t})=>{let e=Td(t,{animation:"none"});return{display:"inline-block",variants:[{props:{variant:"determinate"},style:{...Ss(t,"transform")}},{props:{variant:"indeterminate"},style:GP||{animation:`${Ky} 1.4s linear infinite`}},...e?[{props:{variant:"indeterminate"},style:e}]:[],...Object.entries(t.palette).filter(hu()).map(([n])=>({props:{color:n},style:{color:(t.vars||t).palette[n].main}}))]}})),XP=zt("svg",{name:"MuiCircularProgress",slot:"Svg"})({display:"block"}),qP=zt("circle",{name:"MuiCircularProgress",slot:"Circle",overridesResolver:(t,e)=>{let{ownerState:n}=t;return[e.circle,n.disableShrink&&e.circleDisableShrink]}})(_s(({theme:t})=>{let e=Td(t,{animation:"none"});return{stroke:"currentColor",variants:[{props:{variant:"determinate"},style:{...Ss(t,"stroke-dashoffset")}},{props:{variant:"indeterminate"},style:{strokeDasharray:"80px, 200px",strokeDashoffset:0}},{props:({ownerState:n})=>n.variant==="indeterminate"&&!n.disableShrink,style:HP||{animation:`${$y} 1.4s ease-in-out infinite`}},...e?[{props:({ownerState:n})=>n.variant==="indeterminate"&&!n.disableShrink,style:e}]:[]]}})),YP=zt("circle",{name:"MuiCircularProgress",slot:"Track"})(_s(({theme:t})=>({stroke:"currentColor",opacity:(t.vars||t).palette.action.activatedOpacity}))),ZP=aA.forwardRef(function(e,n){let i=_r({props:e,name:"MuiCircularProgress"}),{className:r,color:s="primary",disableShrink:a=!1,enableTrackSlot:o=!1,min:l,max:c,size:u=40,style:d,thickness:h=3.6,value:f=i.min??0,variant:p="indeterminate",...y}=i,S=l??0,m=c??100,g={...i,color:s,disableShrink:a,size:u,thickness:h,value:f,variant:p,enableTrackSlot:o},v=kP(g),_={},b={},A={};if(p==="determinate"){let M=2*Math.PI*((yi-h)/2),T=m-S;_.strokeDasharray=M.toFixed(3),_.strokeDashoffset=T>0?`${((m-f)/T*M).toFixed(3)}px`:`${M.toFixed(3)}px`,b.transform="rotate(-90deg)",A["aria-valuenow"]=f,A["aria-valuemin"]=S,A["aria-valuemax"]=m}return(0,ml.jsx)(WP,{className:dt(v.root,r),style:{width:u,height:u,...b,...d},ownerState:g,ref:n,role:"progressbar",...A,...y,children:(0,ml.jsxs)(XP,{className:v.svg,ownerState:g,viewBox:`${yi/2} ${yi/2} ${yi} ${yi}`,children:[o?(0,ml.jsx)(YP,{className:v.track,ownerState:g,cx:yi,cy:yi,r:(yi-h)/2,fill:"none",strokeWidth:h,"aria-hidden":"true"}):null,(0,ml.jsx)(qP,{className:v.circle,style:_,ownerState:g,cx:yi,cy:yi,r:(yi-h)/2,fill:"none",strokeWidth:h})]})})}),Jy=ZP;function oA(t){return ki("MuiButton",t)}var jP=Wi("MuiButton",["root","text","outlined","contained","disableElevation","focusVisible","disabled","colorInherit","colorPrimary","colorSecondary","colorSuccess","colorError","colorInfo","colorWarning","sizeMedium","sizeSmall","sizeLarge","fullWidth","startIcon","endIcon","icon","loading","loadingWrapper","loadingIconPlaceholder","loadingIndicator","loadingPositionCenter","loadingPositionStart","loadingPositionEnd"]),Ts=jP;var lA=W(se(),1),KP=lA.createContext({}),cA=KP;var uA=W(se(),1),$P=uA.createContext(void 0),fA=$P;var Yi=W(lt(),1),JP=t=>{let{color:e,disableElevation:n,fullWidth:i,size:r,variant:s,loading:a,loadingPosition:o,classes:l}=t,c={root:["root",a&&"loading",s,`size${fs(r)}`,`color${fs(e)}`,n&&"disableElevation",i&&"fullWidth",a&&`loadingPosition${fs(o)}`],startIcon:["icon","startIcon"],endIcon:["icon","endIcon"],loadingIndicator:["loadingIndicator"],loadingWrapper:["loadingWrapper"]},u=us(c,oA,l);return{...l,...u}},dA=[{props:{size:"small"},style:{"& > *:nth-of-type(1)":{fontSize:18}}},{props:{size:"medium"},style:{"& > *:nth-of-type(1)":{fontSize:20}}},{props:{size:"large"},style:{"& > *:nth-of-type(1)":{fontSize:22}}}],QP=zt(jy,{shouldForwardProp:t=>Md(t)||t==="classes",name:"MuiButton",slot:"Root",overridesResolver:(t,e)=>{let{ownerState:n}=t;return[e.root,e[n.variant],e[`size${fs(n.size)}`],n.color==="inherit"&&e.colorInherit,n.disableElevation&&e.disableElevation,n.fullWidth&&e.fullWidth,n.loading&&e.loading]}})(_s(({theme:t})=>{let e=t.palette.mode==="light"?t.palette.grey[300]:t.palette.grey[800],n=t.palette.mode==="light"?t.palette.grey.A100:t.palette.grey[700];return{...t.typography.button,minWidth:64,padding:"6px 16px",border:0,borderRadius:(t.vars||t).shape.borderRadius,...Ss(t,["background-color","box-shadow","border-color","color"],{duration:t.transitions.duration.short}),"&:hover":{textDecoration:"none"},[`&.${Ts.disabled}`]:{color:(t.vars||t).palette.action.disabled},variants:[{props:{variant:"contained"},style:{color:"var(--variant-containedColor)",backgroundColor:"var(--variant-containedBg)",boxShadow:(t.vars||t).shadows[2],"&:hover":{boxShadow:(t.vars||t).shadows[4],"@media (hover: none)":{boxShadow:(t.vars||t).shadows[2]}},"&:active":{boxShadow:(t.vars||t).shadows[8]},[`&.${Ts.focusVisible}`]:{...t.focusVisible,boxShadow:t.focusVisible?.boxShadow?`${(t.vars||t).shadows[6]}, ${t.focusVisible.boxShadow}`:(t.vars||t).shadows[6]},[`&.${Ts.disabled}`]:{color:(t.vars||t).palette.action.disabled,boxShadow:(t.vars||t).shadows[0],backgroundColor:(t.vars||t).palette.action.disabledBackground}}},{props:{variant:"outlined"},style:{padding:"5px 15px",border:"1px solid currentColor",borderColor:"var(--variant-outlinedBorder, currentColor)",backgroundColor:"var(--variant-outlinedBg)",color:"var(--variant-outlinedColor)",[`&.${Ts.disabled}`]:{border:`1px solid ${(t.vars||t).palette.action.disabledBackground}`}}},{props:{variant:"text"},style:{padding:"6px 8px",color:"var(--variant-textColor)",backgroundColor:"var(--variant-textBg)"}},...Object.entries(t.palette).filter(hu()).map(([i])=>({props:{color:i},style:{"--variant-textColor":(t.vars||t).palette[i].main,"--variant-outlinedColor":(t.vars||t).palette[i].main,"--variant-outlinedBorder":t.alpha((t.vars||t).palette[i].main,.5),"--variant-containedColor":(t.vars||t).palette[i].contrastText,"--variant-containedBg":(t.vars||t).palette[i].main,"@media (hover: hover)":{"&:hover":{"--variant-containedBg":(t.vars||t).palette[i].dark,"--variant-textBg":t.alpha((t.vars||t).palette[i].main,(t.vars||t).palette.action.hoverOpacity),"--variant-outlinedBorder":(t.vars||t).palette[i].main,"--variant-outlinedBg":t.alpha((t.vars||t).palette[i].main,(t.vars||t).palette.action.hoverOpacity)}}}})),{props:{color:"inherit"},style:{color:"inherit",borderColor:"currentColor","--variant-containedBg":t.vars?t.vars.palette.Button.inheritContainedBg:e,"@media (hover: hover)":{"&:hover":{"--variant-containedBg":t.vars?t.vars.palette.Button.inheritContainedHoverBg:n,"--variant-textBg":t.alpha((t.vars||t).palette.text.primary,(t.vars||t).palette.action.hoverOpacity),"--variant-outlinedBg":t.alpha((t.vars||t).palette.text.primary,(t.vars||t).palette.action.hoverOpacity)}}}},{props:{size:"small",variant:"text"},style:{padding:"4px 5px",fontSize:t.typography.pxToRem(13)}},{props:{size:"large",variant:"text"},style:{padding:"8px 11px",fontSize:t.typography.pxToRem(15)}},{props:{size:"small",variant:"outlined"},style:{padding:"3px 9px",fontSize:t.typography.pxToRem(13)}},{props:{size:"large",variant:"outlined"},style:{padding:"7px 21px",fontSize:t.typography.pxToRem(15)}},{props:{size:"small",variant:"contained"},style:{padding:"4px 10px",fontSize:t.typography.pxToRem(13)}},{props:{size:"large",variant:"contained"},style:{padding:"8px 22px",fontSize:t.typography.pxToRem(15)}},{props:{disableElevation:!0},style:{boxShadow:"none","&:hover":{boxShadow:"none"},[`&.${Ts.focusVisible}`]:{boxShadow:t.focusVisible?.boxShadow??"none"},"&:active":{boxShadow:"none"},[`&.${Ts.disabled}`]:{boxShadow:"none"}}},{props:{fullWidth:!0},style:{width:"100%"}},{props:{loading:!0,loadingPosition:"center"},style:{...Ss(t,["background-color","box-shadow","border-color"],{duration:t.transitions.duration.short}),[`&.${Ts.loading}`]:{color:"transparent"}}}]}})),eO=zt("span",{name:"MuiButton",slot:"StartIcon",overridesResolver:(t,e)=>{let{ownerState:n}=t;return[e.startIcon,n.loading&&e.startIconLoadingStart]}})(({theme:t})=>({display:"inherit",alignItems:"center",marginRight:8,marginLeft:-4,"&::before":{content:'"\\200b"',width:0,overflow:"hidden"},variants:[{props:{size:"small"},style:{marginLeft:-2}},{props:{loadingPosition:"start",loading:!0},style:{...Ss(t,["opacity"],{duration:t.transitions.duration.short}),opacity:0}},{props:{loadingPosition:"start",loading:!0,fullWidth:!0},style:{marginRight:-8}},...dA]})),tO=zt("span",{name:"MuiButton",slot:"EndIcon",overridesResolver:(t,e)=>{let{ownerState:n}=t;return[e.endIcon,n.loading&&e.endIconLoadingEnd]}})(({theme:t})=>({display:"inherit",marginRight:-4,marginLeft:8,variants:[{props:{size:"small"},style:{marginRight:-2}},{props:{loadingPosition:"end",loading:!0},style:{...Ss(t,["opacity"],{duration:t.transitions.duration.short}),opacity:0}},{props:{loadingPosition:"end",loading:!0,fullWidth:!0},style:{marginLeft:-8}},...dA]})),nO=zt("span",{name:"MuiButton",slot:"LoadingIndicator"})(({theme:t})=>({display:"none",position:"absolute",visibility:"visible",variants:[{props:{loading:!0},style:{display:"flex"}},{props:{loadingPosition:"start"},style:{left:14}},{props:{loadingPosition:"start",size:"small"},style:{left:10}},{props:{variant:"text",loadingPosition:"start"},style:{left:6}},{props:{loadingPosition:"center"},style:{left:"50%",transform:"translate(-50%)",color:(t.vars||t).palette.action.disabled}},{props:{loadingPosition:"end"},style:{right:14}},{props:{loadingPosition:"end",size:"small"},style:{right:10}},{props:{variant:"text",loadingPosition:"end"},style:{right:6}},{props:{loadingPosition:"start",fullWidth:!0},style:{position:"relative",left:-10}},{props:{loadingPosition:"end",fullWidth:!0},style:{position:"relative",right:-10}}]})),hA=zt("span",{name:"MuiButton",slot:"LoadingIconPlaceholder"})({display:"inline-block",width:"1em",height:"1em"}),iO=du.forwardRef(function(e,n){let i=du.useContext(cA),r=du.useContext(fA),s=pr(i,e),a=_r({props:s,name:"MuiButton"}),{children:o,color:l="primary",component:c="button",className:u,disabled:d=!1,disableElevation:h=!1,disableFocusRipple:f=!1,endIcon:p,focusVisibleClassName:y,fullWidth:S=!1,id:m,loading:g=null,loadingIndicator:v,loadingPosition:_="center",size:b="medium",startIcon:A,type:M,variant:T="text",...N}=a,C=Iy(m),E=v??(0,Yi.jsx)(Jy,{"aria-labelledby":C,color:"inherit",size:16}),B={...a,color:l,component:c,disabled:d,disableElevation:h,disableFocusRipple:f,fullWidth:S,loading:g,loadingIndicator:E,loadingPosition:_,size:b,type:M,variant:T},x=JP(B),I=(A||g&&_==="start")&&(0,Yi.jsx)(eO,{className:x.startIcon,ownerState:B,children:A||(0,Yi.jsx)(hA,{className:x.loadingIconPlaceholder,ownerState:B})}),w=(p||g&&_==="end")&&(0,Yi.jsx)(tO,{className:x.endIcon,ownerState:B,children:p||(0,Yi.jsx)(hA,{className:x.loadingIconPlaceholder,ownerState:B})}),V=r||"",X=typeof g=="boolean"?(0,Yi.jsx)("span",{className:x.loadingWrapper,style:{display:"contents"},children:g&&(0,Yi.jsx)(nO,{className:x.loadingIndicator,ownerState:B,children:E})}):null,{root:re,...le}=x;return(0,Yi.jsxs)(QP,{ownerState:B,className:dt(i.className,x.root,u,V),component:c,disabled:d||g,focusRipple:!f,focusVisibleClassName:dt(x.focusVisible,y),ref:n,internalNativeButton:!0,type:M,id:g?C:m,...N,classes:le,children:[I,_!=="end"&&X,o,_==="end"&&X,w]})}),Nd=iO;var gA=W(se(),1);var Z6=W(se(),1);var pA=W(lt(),1);function Qy({theme:t,...e}){let n=Ln in t?t[Ln]:void 0;return(0,pA.jsx)(al,{...e,themeId:n?Ln:void 0,theme:n||t})}var rO=W(lt(),1),pu={attribute:"data-mui-color-scheme",colorSchemeStorageKey:"mui-color-scheme",defaultLightColorScheme:"light",defaultDarkColorScheme:"dark",modeStorageKey:"mui-mode"};var sO=W(lt(),1),{CssVarsProvider:aO,useColorScheme:s8,getInitColorSchemeScript:a8}=pd({themeId:Ln,theme:()=>xs({cssVariables:!0}),colorSchemeStorageKey:pu.colorSchemeStorageKey,modeStorageKey:pu.modeStorageKey,defaultColorScheme:{light:pu.defaultLightColorScheme,dark:pu.defaultDarkColorScheme},resolveTheme:t=>{let e={...t,typography:lu(t.palette,t.typography)};return e.unstable_sx=function(i){return di({sx:i,theme:this})},e}});var mA=aO;var ev=W(lt(),1);function Dd({theme:t,...e}){let n=gA.useMemo(()=>{if(typeof t=="function")return t;let i=Ln in t?t[Ln]:t;return"colorSchemes"in i?null:"vars"in i?t:{...t,vars:null}},[t]);return n?(0,ev.jsx)(Qy,{theme:n,...e}):(0,ev.jsx)(mA,{theme:t,...e})}var zA=1;var FA=3,Gv=0,VA=1,Ap=2;var GA=1;var HA=100;var kA=204,WA=205;var Mv=0,Tv=1,Ev=2,rp=3,Av=4,wv=5,Cv=6,Rv=7,Hv=0,XA=1,qA=2;var kv=1,Wv=2,Xv=3,qv=4,Yv=5,Zv=6,jv=7;var Kv=300;var YA=302;var Nv=1e3,_u=1001,Dv=1002;var ZA=1006;var jA=1008;var KA=1009;var $A=1015;var JA=1023;var Su=2300,sp=2301,ep=2302,Pv=2303,Ov=2400,Lv=2401,Iv=2402;var $v="",vn="srgb",Uv="srgb-linear",Bv="linear",tp="srgb";var np=7680;var QA=519;var ew=35044;var Ns=2e3,ap=2001;function oO(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function lO(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function zv(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}var yA={},op=null;function tw(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function tt(...t){t=tw(t);let e="THREE."+t.shift();if(op)op("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function $e(...t){t=tw(t);let e="THREE."+t.shift();if(op)op("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function ip(...t){let e=t.join(" ");e in yA||(yA[e]=!0,tt(...t))}var cO={[Mv]:Mv,[Ev]:Cv,[Av]:Av,[rp]:wv,[Tv]:Tv,[Cv]:Ev,[Rv]:Rv,[wv]:rp},Ps=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var g8=Math.PI/180,uO=180/Math.PI;function Du(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[t&255]+Wt[t>>8&255]+Wt[t>>16&255]+Wt[t>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[n&63|128]+Wt[n>>8&255]+"-"+Wt[n>>16&255]+Wt[n>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function he(t,e,n){return Math.max(e,Math.min(n,t))}function fO(t,e){return(t%e+e)%e}function tv(t,e,n){return(1-n)*t+n*e}function Jv(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hO(t,e){if(e.constructor===Float32Array)return t;let n=Jv(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function dO(t,e){if(e.constructor===Float32Array)return t;let n=Jv(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var we=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=he(this.x,e.x,n.x),this.y=he(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=he(this.x,e,n),this.y=he(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(he(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ki=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],f=s[a+1],p=s[a+2],y=s[a+3];if(d!==y||l!==h||c!==f||u!==p){let S=l*h+c*f+u*p+d*y;S<0&&(h=-h,f=-f,p=-p,y=-y,S=-S);let m=1-o;if(S<.9995){let g=Math.acos(S),v=Math.sin(g);m=Math.sin(m*g)/v,o=Math.sin(o*g)/v,l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+y*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+y*o;let g=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=g,c*=g,u*=g,d*=g}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],h=s[a+1],f=s[a+2],p=s[a+3];return e[n]=o*p+u*d+l*f-c*h,e[n+1]=l*p+u*h+c*d-o*f,e[n+2]=c*p+u*f+o*h-l*d,e[n+3]=u*p-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),h=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(he(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(vA.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(vA.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=he(this.x,e.x,n.x),this.y=he(this.y,e.y,n.y),this.z=he(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=he(this.x,e,n),this.y=he(this.y,e,n),this.z=he(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nv.copy(this).projectOnVector(e),this.sub(nv)}reflect(e){return this.sub(nv.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(he(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nv=new R,vA=new Ki,Q=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],y=r[0],S=r[3],m=r[6],g=r[1],v=r[4],_=r[7],b=r[2],A=r[5],M=r[8];return s[0]=a*y+o*g+l*b,s[3]=a*S+o*v+l*A,s[6]=a*m+o*_+l*M,s[1]=c*y+u*g+d*b,s[4]=c*S+u*v+d*A,s[7]=c*m+u*_+d*M,s[2]=h*y+f*g+p*b,s[5]=h*S+f*v+p*A,s[8]=h*m+f*_+p*M,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,p=n*d+i*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(r*c-u*i)*y,e[2]=(o*i-r*a)*y,e[3]=h*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=f*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return ip("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iv.makeScale(e,n)),this}rotate(e){return ip("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iv.makeRotation(-e)),this}translate(e,n){return ip("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iv.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iv=new Q,xA=new Q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_A=new Q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pO(){let t={enabled:!0,workingColorSpace:Uv,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===tp&&(r.r=wr(r.r),r.g=wr(r.g),r.b=wr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tp&&(r.r=wl(r.r),r.g=wl(r.g),r.b=wl(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$v?Bv:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Uv]:{primaries:e,whitePoint:i,transfer:Bv,toXYZ:xA,fromXYZ:_A,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:tp,toXYZ:xA,fromXYZ:_A,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),t}var ei=pO();function wr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function wl(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var gl,lp=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{gl===void 0&&(gl=zv("canvas")),gl.width=e.width,gl.height=e.height;let r=gl.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=gl}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=zv("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(wr(n[i]/255)*255):n[i]=wr(n[i]);return{data:n,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mO=0,cp=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mO++}),this.uuid=Du(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(rv(r[a].image)):s.push(rv(r[a]))}else s=rv(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function rv(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?lp.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var gO=0,sv=new R,Cl=class t extends Ps{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=_u,r=_u,s=ZA,a=jA,o=JA,l=KA,c=t.DEFAULT_ANISOTROPY,u=$v){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gO++}),this.uuid=Du(),this.name="",this.source=new cp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sv).x}get height(){return this.source.getSize(sv).y}get depth(){return this.source.getSize(sv).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){tt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){tt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nv:e.x=e.x-Math.floor(e.x);break;case _u:e.x=e.x<0?0:1;break;case Dv:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nv:e.y=e.y-Math.floor(e.y);break;case _u:e.y=e.y<0?0:1;break;case Dv:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cl.DEFAULT_IMAGE=null;Cl.DEFAULT_MAPPING=Kv;Cl.DEFAULT_ANISOTROPY=1;var xn=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],S=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-S)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+S)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let v=(c+1)/2,_=(f+1)/2,b=(m+1)/2,A=(u+h)/4,M=(d+y)/4,T=(p+S)/4;return v>_&&v>b?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=A/i,s=M/i):_>b?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=A/r,s=T/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=M/s,r=T/s),this.set(i,r,s,n),this}let g=Math.sqrt((S-p)*(S-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(S-p)/g,this.y=(d-y)/g,this.z=(h-u)/g,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=he(this.x,e.x,n.x),this.y=he(this.y,e.y,n.y),this.z=he(this.z,e.z,n.z),this.w=he(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=he(this.x,e,n),this.y=he(this.y,e,n),this.z=he(this.z,e,n),this.w=he(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Je=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,u,d,h,f,p,y,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,d,h,f,p,y,S)}set(e,n,i,r,s,a,o,l,c,u,d,h,f,p,y,S){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=y,m[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/yl.setFromMatrixColumn(e,0).length(),s=1/yl.setFromMatrixColumn(e,1).length(),a=1/yl.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,y=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=f+p*c,n[5]=h-y*c,n[9]=-o*l,n[2]=y-h*c,n[6]=p+f*c,n[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;n[0]=h+y*o,n[4]=p*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*u,n[9]=-o,n[2]=f*o-p,n[6]=y+h*o,n[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;n[0]=h-y*o,n[4]=-a*d,n[8]=p+f*o,n[1]=f+p*o,n[5]=a*u,n[9]=y-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,y=o*d;n[0]=l*u,n[4]=p*c-f,n[8]=h*c+y,n[1]=l*d,n[5]=y*c+h,n[9]=f*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,p=o*l,y=o*c;n[0]=l*u,n[4]=y-h*d,n[8]=p*d+f,n[1]=d,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=f*d+p,n[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,p=o*l,y=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+y,n[5]=a*u,n[9]=f*d-p,n[2]=p*d-f,n[6]=o*u,n[10]=y*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yO,e,vO)}lookAt(e,n,i){let r=this.elements;return In.subVectors(e,n),In.lengthSq()===0&&(In.z=1),In.normalize(),Es.crossVectors(i,In),Es.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Es.crossVectors(i,In)),Es.normalize(),Pd.crossVectors(In,Es),r[0]=Es.x,r[4]=Pd.x,r[8]=In.x,r[1]=Es.y,r[5]=Pd.y,r[9]=In.y,r[2]=Es.z,r[6]=Pd.z,r[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],y=i[6],S=i[10],m=i[14],g=i[3],v=i[7],_=i[11],b=i[15],A=r[0],M=r[4],T=r[8],N=r[12],C=r[1],E=r[5],B=r[9],x=r[13],I=r[2],w=r[6],V=r[10],X=r[14],re=r[3],le=r[7],Le=r[11],nt=r[15];return s[0]=a*A+o*C+l*I+c*re,s[4]=a*M+o*E+l*w+c*le,s[8]=a*T+o*B+l*V+c*Le,s[12]=a*N+o*x+l*X+c*nt,s[1]=u*A+d*C+h*I+f*re,s[5]=u*M+d*E+h*w+f*le,s[9]=u*T+d*B+h*V+f*Le,s[13]=u*N+d*x+h*X+f*nt,s[2]=p*A+y*C+S*I+m*re,s[6]=p*M+y*E+S*w+m*le,s[10]=p*T+y*B+S*V+m*Le,s[14]=p*N+y*x+S*X+m*nt,s[3]=g*A+v*C+_*I+b*re,s[7]=g*M+v*E+_*w+b*le,s[11]=g*T+v*B+_*V+b*Le,s[15]=g*N+v*x+_*X+b*nt,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],y=e[7],S=e[11],m=e[15],g=l*f-c*h,v=o*f-c*d,_=o*h-l*d,b=a*f-c*u,A=a*h-l*u,M=a*d-o*u;return n*(y*g-S*v+m*_)-i*(p*g-S*b+m*A)+r*(p*v-y*b+m*M)-s*(p*_-y*A+S*M)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return n*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],y=e[13],S=e[14],m=e[15],g=n*o-i*a,v=n*l-r*a,_=n*c-s*a,b=i*l-r*o,A=i*c-s*o,M=r*c-s*l,T=u*y-d*p,N=u*S-h*p,C=u*m-f*p,E=d*S-h*y,B=d*m-f*y,x=h*m-f*S,I=g*x-v*B+_*E+b*C-A*N+M*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/I;return e[0]=(o*x-l*B+c*E)*w,e[1]=(r*B-i*x-s*E)*w,e[2]=(y*M-S*A+m*b)*w,e[3]=(h*A-d*M-f*b)*w,e[4]=(l*C-a*x-c*N)*w,e[5]=(n*x-r*C+s*N)*w,e[6]=(S*_-p*M-m*v)*w,e[7]=(u*M-h*_+f*v)*w,e[8]=(a*B-o*C+c*T)*w,e[9]=(i*C-n*B-s*T)*w,e[10]=(p*A-y*_+m*g)*w,e[11]=(d*_-u*A-f*g)*w,e[12]=(o*N-a*E-l*T)*w,e[13]=(n*E-i*N+r*T)*w,e[14]=(y*v-p*b-S*g)*w,e[15]=(u*b-d*v+h*g)*w,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,p=s*d,y=a*u,S=a*d,m=o*d,g=l*c,v=l*u,_=l*d,b=i.x,A=i.y,M=i.z;return r[0]=(1-(y+m))*b,r[1]=(f+_)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-_)*A,r[5]=(1-(h+m))*A,r[6]=(S+g)*A,r[7]=0,r[8]=(p+v)*M,r[9]=(S-g)*M,r[10]=(1-(h+y))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=yl.set(r[0],r[1],r[2]).length(),o=yl.set(r[4],r[5],r[6]).length(),l=yl.set(r[8],r[9],r[10]).length();s<0&&(a=-a),vi.copy(this);let c=1/a,u=1/o,d=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=d,vi.elements[9]*=d,vi.elements[10]*=d,n.setFromRotationMatrix(vi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Ns,l=!1){let c=this.elements,u=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),f=(i+r)/(i-r),p,y;if(l)p=s/(a-s),y=a*s/(a-s);else if(o===Ns)p=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===ap)p=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Ns,l=!1){let c=this.elements,u=2/(n-e),d=2/(i-r),h=-(n+e)/(n-e),f=-(i+r)/(i-r),p,y;if(l)p=1/(a-s),y=a/(a-s);else if(o===Ns)p=-2/(a-s),y=-(a+s)/(a-s);else if(o===ap)p=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},yl=new R,vi=new Je,yO=new R(0,0,0),vO=new R(1,1,1),Es=new R,Pd=new R,In=new R,SA=new Je,bA=new Ki,Os=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return SA.makeRotationFromQuaternion(e),this.setFromRotationMatrix(SA,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return bA.setFromEuler(this),this.setFromQuaternion(bA,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Os.DEFAULT_ORDER="XYZ";var up=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xO=0,MA=new R,vl=new Ki,br=new Je,Od=new R,mu=new R,_O=new R,SO=new Ki,TA=new R(1,0,0),EA=new R(0,1,0),AA=new R(0,0,1),wA={type:"added"},bO={type:"removed"},xl={type:"childadded",child:null},av={type:"childremoved",child:null},ti=class t extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xO++}),this.uuid=Du(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new R,n=new Os,i=new Ki,r=new R(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new Q}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new up,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return vl.setFromAxisAngle(e,n),this.quaternion.multiply(vl),this}rotateOnWorldAxis(e,n){return vl.setFromAxisAngle(e,n),this.quaternion.premultiply(vl),this}rotateX(e){return this.rotateOnAxis(TA,e)}rotateY(e){return this.rotateOnAxis(EA,e)}rotateZ(e){return this.rotateOnAxis(AA,e)}translateOnAxis(e,n){return MA.copy(e).applyQuaternion(this.quaternion),this.position.add(MA.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(TA,e)}translateY(e){return this.translateOnAxis(EA,e)}translateZ(e){return this.translateOnAxis(AA,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Od.copy(e):Od.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),mu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(mu,Od,this.up):br.lookAt(Od,mu,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),vl.setFromRotationMatrix(br),this.quaternion.premultiply(vl.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wA),xl.child=e,this.dispatchEvent(xl),xl.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(bO),av.child=e,this.dispatchEvent(av),av.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wA),xl.child=e,this.dispatchEvent(xl),xl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,e,_O),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,SO,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ti.DEFAULT_UP=new R(0,1,0);ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nw={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Ld={h:0,s:0,l:0};function ov(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ye=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ei.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ei.workingColorSpace){return this.r=e,this.g=n,this.b=i,ei.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ei.workingColorSpace){if(e=fO(e,1),n=he(n,0,1),i=he(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=ov(a,s,e+1/3),this.g=ov(a,s,e),this.b=ov(a,s,e-1/3)}return ei.colorSpaceToWorking(this,r),this}setStyle(e,n=vn){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=vn){let i=nw[e.toLowerCase()];return i!==void 0?this.setHex(i,n):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wr(e.r),this.g=wr(e.g),this.b=wr(e.b),this}copyLinearToSRGB(e){return this.r=wl(e.r),this.g=wl(e.g),this.b=wl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return ei.workingToColorSpace(Xt.copy(this),e),Math.round(he(Xt.r*255,0,255))*65536+Math.round(he(Xt.g*255,0,255))*256+Math.round(he(Xt.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ei.workingColorSpace){ei.workingToColorSpace(Xt.copy(this),n);let i=Xt.r,r=Xt.g,s=Xt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=ei.workingColorSpace){return ei.workingToColorSpace(Xt.copy(this),n),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=vn){ei.workingToColorSpace(Xt.copy(this),e);let n=Xt.r,i=Xt.g,r=Xt.b;return e!==vn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+n,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(As),e.getHSL(Ld);let i=tv(As.h,Ld.h,n),r=tv(As.s,Ld.s,n),s=tv(As.l,Ld.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new ye;ye.NAMES=nw;var bu=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Os,this.environmentIntensity=1,this.environmentRotation=new Os,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},xi=new R,Mr=new R,lv=new R,Tr=new R,_l=new R,Sl=new R,CA=new R,cv=new R,uv=new R,fv=new R,hv=new xn,dv=new xn,pv=new xn,Rs=class t{constructor(e=new R,n=new R,i=new R){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),xi.subVectors(e,n),r.cross(xi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){xi.subVectors(r,n),Mr.subVectors(i,n),lv.subVectors(e,n);let a=xi.dot(xi),o=xi.dot(Mr),l=xi.dot(lv),c=Mr.dot(Mr),u=Mr.dot(lv),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Tr)===null?!1:Tr.x>=0&&Tr.y>=0&&Tr.x+Tr.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Tr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tr.x),l.addScaledVector(a,Tr.y),l.addScaledVector(o,Tr.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return hv.setScalar(0),dv.setScalar(0),pv.setScalar(0),hv.fromBufferAttribute(e,n),dv.fromBufferAttribute(e,i),pv.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hv,s.x),a.addScaledVector(dv,s.y),a.addScaledVector(pv,s.z),a}static isFrontFacing(e,n,i,r){return xi.subVectors(i,n),Mr.subVectors(e,n),xi.cross(Mr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),xi.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;_l.subVectors(r,i),Sl.subVectors(s,i),cv.subVectors(e,i);let l=_l.dot(cv),c=Sl.dot(cv);if(l<=0&&c<=0)return n.copy(i);uv.subVectors(e,r);let u=_l.dot(uv),d=Sl.dot(uv);if(u>=0&&d<=u)return n.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),n.copy(i).addScaledVector(_l,a);fv.subVectors(e,s);let f=_l.dot(fv),p=Sl.dot(fv);if(p>=0&&f<=p)return n.copy(s);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Sl,o);let S=u*p-f*d;if(S<=0&&d-u>=0&&f-p>=0)return CA.subVectors(s,r),o=(d-u)/(d-u+(f-p)),n.copy(r).addScaledVector(CA,o);let m=1/(S+y+h);return a=y*m,o=h*m,n.copy(i).addScaledVector(_l,a).addScaledVector(Sl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new R(1/0,1/0,1/0),n=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(_i.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(_i.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=_i.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_i):_i.fromBufferAttribute(s,a),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Id.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Id.copy(i.boundingBox)),Id.applyMatrix4(e.matrixWorld),this.union(Id)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gu),Ud.subVectors(this.max,gu),bl.subVectors(e.a,gu),Ml.subVectors(e.b,gu),Tl.subVectors(e.c,gu),ws.subVectors(Ml,bl),Cs.subVectors(Tl,Ml),wa.subVectors(bl,Tl);let n=[0,-ws.z,ws.y,0,-Cs.z,Cs.y,0,-wa.z,wa.y,ws.z,0,-ws.x,Cs.z,0,-Cs.x,wa.z,0,-wa.x,-ws.y,ws.x,0,-Cs.y,Cs.x,0,-wa.y,wa.x,0];return!mv(n,bl,Ml,Tl,Ud)||(n=[1,0,0,0,1,0,0,0,1],!mv(n,bl,Ml,Tl,Ud))?!1:(Bd.crossVectors(ws,Cs),n=[Bd.x,Bd.y,Bd.z],mv(n,bl,Ml,Tl,Ud))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Er=[new R,new R,new R,new R,new R,new R,new R,new R],_i=new R,Id=new Si,bl=new R,Ml=new R,Tl=new R,ws=new R,Cs=new R,wa=new R,gu=new R,Ud=new R,Bd=new R,Ca=new R;function mv(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Ca.fromArray(t,s);let o=r.x*Math.abs(Ca.x)+r.y*Math.abs(Ca.y)+r.z*Math.abs(Ca.z),l=e.dot(Ca),c=n.dot(Ca),u=i.dot(Ca);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var mt=new R,zd=new we,MO=0,Cr=class extends Ps{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MO++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=ew,this.updateRanges=[],this.gpuType=$A,this.version=0,this._normalizationScale=e!==void 0?Jv(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)zd.fromBufferAttribute(this,n),zd.applyMatrix3(e),this.setXY(n,zd.x,zd.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)mt.fromBufferAttribute(this,n),mt.applyMatrix3(e),this.setXYZ(n,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)mt.fromBufferAttribute(this,n),mt.applyMatrix4(e),this.setXYZ(n,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)mt.fromBufferAttribute(this,n),mt.applyNormalMatrix(e),this.setXYZ(n,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)mt.fromBufferAttribute(this,n),mt.transformDirection(e),this.setXYZ(n,mt.x,mt.y,mt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):hO(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):dO(e,this.array)}};var fp=class extends Cr{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var hp=class extends Cr{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Ds=class extends Cr{constructor(e,n,i){super(new Float32Array(e),n,i)}},TO=new Si,yu=new R,gv=new R,Da=class{constructor(e=new R,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):TO.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yu.subVectors(e,this.center);let n=yu.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(yu,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gv.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yu.copy(e.center).add(gv)),this.expandByPoint(yu.copy(e.center).sub(gv))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},EO=0,Qn=new Je,yv=new ti,El=new R,Un=new Si,vu=new Si,At=new R,Ls=class t extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EO++}),this.uuid=Du(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oO(e)?hp:fp)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Q().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return yv.lookAt(e),yv.updateMatrix(),this.applyMatrix4(yv.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(El).negate(),this.translate(El.x,El.y,El.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ds(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Da);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];vu.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Un.min,vu.min),Un.expandByPoint(At),At.addVectors(Un.max,vu.max),Un.expandByPoint(At)):(Un.expandByPoint(vu.min),Un.expandByPoint(vu.max))}Un.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(At));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)At.fromBufferAttribute(o,c),l&&(El.fromBufferAttribute(e,c),At.add(El)),r=Math.max(r,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Cr(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new R,l[N]=new R;let u=new R,d=new R,h=new R,f=new we,p=new we,y=new we,S=new R,m=new R;function g(N,C,E){c[N]=c[C]=c[E]=1,u.fromBufferAttribute(i,N),d.fromBufferAttribute(i,C),h.fromBufferAttribute(i,E),f.fromBufferAttribute(s,N),p.fromBufferAttribute(s,C),y.fromBufferAttribute(s,E),d.sub(u),h.sub(u),p.sub(f),y.sub(f);let B=1/(p.x*y.y-y.x*p.y);isFinite(B)&&(S.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(B),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(B),o[N].add(S),o[C].add(S),o[E].add(S),l[N].add(m),l[C].add(m),l[E].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,C=v.length;N<C;++N){let E=v[N],B=E.start,x=E.count;for(let I=B,w=B+x;I<w;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new R,b=new R,A=new R,M=new R;function T(N){A.fromBufferAttribute(r,N),M.copy(A);let C=o[N];_.copy(C),_.sub(A.multiplyScalar(A.dot(C))).normalize(),b.crossVectors(M,C);let B=b.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,B)}for(let N=0,C=i.count;N<C;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Cr(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new R,s=new R,a=new R,o=new R,l=new R,c=new R,u=new R,d=new R;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),S=e.getX(h+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,S),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,S),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z)}else for(let h=0,f=n.count;h<f;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)At.fromBufferAttribute(e,n),At.normalize(),e.setXYZ(n,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,S=l.length;y<S;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let m=0;m<u;m++)h[p++]=c[f++]}return new Cr(h,u,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vv=new R,AO=new R,wO=new Q,ji=class{constructor(e=new R(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=vv.subVectors(i,n).cross(AO.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(vv),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||wO.getNormalMatrix(e),r=this.coplanarPoint(vv).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},CO=0,Mu=class extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CO++}),this.uuid=Du(),this.name="",this.type="Material",this.blending=GA,this.side=Gv,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kA,this.blendDst=WA,this.blendEquation=HA,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=rp,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=QA,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=np,this.stencilZFail=np,this.stencilZPass=np,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){tt(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){tt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ar=new R,xv=new R,Fd=new R,Vd=new R,Tu=class{constructor(e=new R,n=new R(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ar)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Ar.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ar.copy(this.origin).addScaledVector(this.direction,n),Ar.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){xv.copy(e).add(n).multiplyScalar(.5),Fd.copy(n).sub(e).normalize(),Vd.copy(this.origin).sub(xv);let s=e.distanceTo(n)*.5,a=-this.direction.dot(Fd),o=Vd.dot(this.direction),l=-Vd.dot(Fd),c=Vd.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(xv).addScaledVector(Fd,h),f}intersectSphere(e,n){if(e.radius<0)return null;Ar.subVectors(e.center,this.origin);let i=Ar.dot(this.direction),r=Ar.dot(Ar)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ar)!==null}intersectTriangle(e,n,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=n.x-a.x,y=n.y-a.y,S=n.z-a.z,m=i.x-a.x,g=i.y-a.y,v=i.z-a.z,_=Math.abs(l),b=Math.abs(c),A=Math.abs(u),M,T,N,C,E,B,x,I,w,V,X,re;if(_>=b&&_>=A?(N=l,B=d,w=p,re=m,l>=0?(M=c,T=u,C=h,E=f,x=y,I=S,V=g,X=v):(M=u,T=c,C=f,E=h,x=S,I=y,V=v,X=g)):b>=A?(N=c,B=h,w=y,re=g,c>=0?(M=u,T=l,C=f,E=d,x=S,I=p,V=v,X=m):(M=l,T=u,C=d,E=f,x=p,I=S,V=m,X=v)):(N=u,B=f,w=S,re=v,u>=0?(M=l,T=c,C=d,E=h,x=p,I=y,V=m,X=g):(M=c,T=l,C=h,E=d,x=y,I=p,V=g,X=m)),N===0)return null;let le=M/N,Le=T/N,nt=1/N,_t=C-le*B,ce=E-Le*B,gt=x-le*w,Me=I-Le*w,We=V-le*re,zn=X-Le*re,me=We*Me-zn*gt,qt=_t*zn-ce*We,ct=gt*ce-Me*_t;if(r){if(me<0||qt<0||ct<0)return null}else if((me<0||qt<0||ct<0)&&(me>0||qt>0||ct>0))return null;let sn=me+qt+ct;if(sn===0)return null;let an=nt*(me*B+qt*w+ct*re);return(sn>0?an<0:an>0)?null:this.at(an/sn,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rl=class extends Mu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Os,this.combine=Hv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},RA=new Je,Ra=new Tu,Gd=new Da,NA=new R,Hd=new R,kd=new R,Wd=new R,_v=new R,Xd=new R,DA=new R,qd=new R,Eu=class extends ti{constructor(e=new Ls,n=new Rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Xd.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(_v.fromBufferAttribute(d,e),a?Xd.addScaledVector(_v,u):Xd.addScaledVector(_v.sub(n),u))}n.add(Xd)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gd.copy(i.boundingSphere),Gd.applyMatrix4(s),Ra.copy(e.ray).recast(e.near),!(Gd.containsPoint(Ra.origin)===!1&&(Ra.intersectSphere(Gd,NA)===null||Ra.origin.distanceToSquared(NA)>(e.far-e.near)**2))&&(RA.copy(s).invert(),Ra.copy(e.ray).applyMatrix4(RA),!(i.boundingBox!==null&&Ra.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ra)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){let S=h[p],m=a[S.materialIndex],g=Math.max(S.start,f.start),v=Math.min(o.count,Math.min(S.start+S.count,f.start+f.count));for(let _=g,b=v;_<b;_+=3){let A=o.getX(_),M=o.getX(_+1),T=o.getX(_+2);r=Yd(this,m,e,i,c,u,d,A,M,T),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=S.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let S=p,m=y;S<m;S+=3){let g=o.getX(S),v=o.getX(S+1),_=o.getX(S+2);r=Yd(this,a,e,i,c,u,d,g,v,_),r&&(r.faceIndex=Math.floor(S/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){let S=h[p],m=a[S.materialIndex],g=Math.max(S.start,f.start),v=Math.min(l.count,Math.min(S.start+S.count,f.start+f.count));for(let _=g,b=v;_<b;_+=3){let A=_,M=_+1,T=_+2;r=Yd(this,m,e,i,c,u,d,A,M,T),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=S.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let S=p,m=y;S<m;S+=3){let g=S,v=S+1,_=S+2;r=Yd(this,a,e,i,c,u,d,g,v,_),r&&(r.faceIndex=Math.floor(S/3),n.push(r))}}}};function RO(t,e,n,i,r,s,a,o){let l;if(e.side===VA?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Gv,o),l===null)return null;qd.copy(o),qd.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(qd);return c<n.near||c>n.far?null:{distance:c,point:qd.clone(),object:t}}function Yd(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Hd),t.getVertexPosition(l,kd),t.getVertexPosition(c,Wd);let u=RO(t,e,n,i,Hd,kd,Wd,DA);if(u){let d=new R;Rs.getBarycoord(DA,Hd,kd,Wd,d),r&&(u.uv=Rs.getInterpolatedAttribute(r,o,l,c,d,new we)),s&&(u.uv1=Rs.getInterpolatedAttribute(s,o,l,c,d,new we)),a&&(u.normal=Rs.getInterpolatedAttribute(a,o,l,c,d,new R),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new R,materialIndex:0};Rs.getNormal(Hd,kd,Wd,h.normal),u.face=h,u.barycoord=d}return u}var Na=new Da,NO=new we(.5,.5),Zd=new R,Au=class{constructor(e=new ji,n=new ji,i=new ji,r=new ji,s=new ji,a=new ji){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ns,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],y=s[9],S=s[10],m=s[11],g=s[12],v=s[13],_=s[14],b=s[15];if(r[0].setComponents(c-a,f-u,m-p,b-g).normalize(),r[1].setComponents(c+a,f+u,m+p,b+g).normalize(),r[2].setComponents(c+o,f+d,m+y,b+v).normalize(),r[3].setComponents(c-o,f-d,m-y,b-v).normalize(),i)r[4].setComponents(l,h,S,_).normalize(),r[5].setComponents(c-l,f-h,m-S,b-_).normalize();else if(r[4].setComponents(c-l,f-h,m-S,b-_).normalize(),n===Ns)r[5].setComponents(c+l,f+h,m+S,b+_).normalize();else if(n===ap)r[5].setComponents(l,h,S,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Na.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Na)}intersectsSprite(e){Na.center.set(0,0,0);let n=NO.distanceTo(e.center);return Na.radius=.7071067811865476+n,Na.applyMatrix4(e.matrixWorld),this.intersectsSphere(Na)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Zd.x=r.normal.x>0?e.max.x:e.min.x,Zd.y=r.normal.y>0?e.max.y:e.min.y,Zd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zd)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nl=class extends Mu{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dp=new R,pp=new R,PA=new Je,xu=new Tu,jd=new Da,Sv=new R,OA=new R,wu=class extends ti{constructor(e=new Ls,n=new Nl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)dp.fromBufferAttribute(n,r-1),pp.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=dp.distanceTo(pp);e.setAttribute("lineDistance",new Ds(i,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),jd.copy(i.boundingSphere),jd.applyMatrix4(r),jd.radius+=s,e.ray.intersectsSphere(jd)===!1)return;PA.copy(r).invert(),xu.copy(e.ray).applyMatrix4(PA);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let y=f,S=p-1;y<S;y+=c){let m=u.getX(y),g=u.getX(y+1),v=Kd(this,e,xu,l,m,g,y);v&&n.push(v)}if(this.isLineLoop){let y=u.getX(p-1),S=u.getX(f),m=Kd(this,e,xu,l,y,S,p-1);m&&n.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let y=f,S=p-1;y<S;y+=c){let m=Kd(this,e,xu,l,y,y+1,y);m&&n.push(m)}if(this.isLineLoop){let y=Kd(this,e,xu,l,p-1,f,p-1);y&&n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Kd(t,e,n,i,r,s,a){let o=t.geometry.attributes.position;if(dp.fromBufferAttribute(o,r),pp.fromBufferAttribute(o,s),n.distanceSqToSegment(dp,pp,Sv,OA)>i)return;Sv.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(Sv);if(!(c<e.near||c>e.far))return{distance:c,point:OA.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}var Cu=class t extends Ls{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],a=[],o=[],l=[],c=new R,u=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){let f=i+d/n*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ds(a,3)),this.setAttribute("normal",new Ds(o,3)),this.setAttribute("uv",new Ds(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var mp=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(a-u)/h;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new we:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new R,r=[],s=[],a=[],o=new R,l=new Je;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new R)}s[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(he(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(he(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function DO(t,e){let n=1-t;return n*n*n*e}function PO(t,e){let n=1-t;return 3*n*n*t*e}function OO(t,e){return 3*(1-t)*t*t*e}function LO(t,e){return t*t*t*e}function bv(t,e,n,i,r){return DO(t,e)+PO(t,n)+OO(t,i)+LO(t,r)}var Pa=class extends mp{constructor(e=new R,n=new R,i=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new R){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(bv(e,r.x,s.x,a.x,o.x),bv(e,r.y,s.y,a.y,o.y),bv(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}};function iw(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(LA(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(LA(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function rn(t){let e={};for(let n=0;n<t.length;n++){let i=iw(t[n]);for(let r in i)e[r]=i[r]}return e}function LA(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Al(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function $d(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Is=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gp=class extends Is{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ov,endingEnd:Ov}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lv:s=e,o=2*n-i;break;case Iv:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lv:a=e,l=2*i-n;break;case Iv:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),y=p*p,S=y*p,m=-h*S+2*h*y-h*p,g=(1+h)*S+(-1.5-2*h)*y+(-.5+h)*p+1,v=(-1-f)*S+(1.5+f)*y+.5*p,_=f*S-f*y;for(let b=0;b!==o;++b)s[b]=m*a[u+b]+g*a[c+b]+v*a[l+b]+_*a[d+b];return s}},yp=class extends Is{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(r-n),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},vp=class extends Is{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xp=class extends Is{interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-n)/(r-n),y=1-p;for(let S=0;S!==o;++S)s[S]=a[c+S]*y+a[l+S]*p;return s}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],S=a[l+p],m=f*h+p*2,g=d[m],v=d[m+1],_=e*h+p*2,b=u[_],A=u[_+1],M=UO(i,n,g,b,r);s[p]=rw(M,y,v,A,S)}return s}};function rw(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function IO(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function UO(t,e,n,i,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let o=rw(s,e,n,i,r)-t;if(Math.abs(o)<1e-10)break;let l=IO(s,e,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Bn=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Al(n,this.TimeBufferType),this.values=Al(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Al(e.times,Array),values:Al(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),$d(e.settings)&&(i.settings={inTangents:Al(e.settings.inTangents,Array),outTangents:Al(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new xp(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Su:n=this.InterpolantFactoryMethodDiscrete;break;case sp:n=this.InterpolantFactoryMethodLinear;break;case ep:n=this.InterpolantFactoryMethodSmooth;break;case Pv:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Su;case this.InterpolantFactoryMethodLinear:return sp;case this.InterpolantFactoryMethodSmooth:return ep;case this.InterpolantFactoryMethodBezier:return Pv}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;$d(this.settings)&&(IA(this.settings.inTangents,e),IA(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;$d(this.settings)&&(UA(this.settings.inTangents,e),UA(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&lO(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ep,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let y=n[d+p];if(y!==n[h+p]||y!==n[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)n[h+f]=n[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,$d(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function IA(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function UA(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=sp;var Us=class extends Bn{constructor(e,n,i){super(e,n,i)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Su;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends Bn{constructor(e,n,i,r){super(e,n,i,r)}};_p.prototype.ValueTypeName="color";var Sp=class extends Bn{constructor(e,n,i,r){super(e,n,i,r)}};Sp.prototype.ValueTypeName="number";var bp=class extends Is{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let u=c+o;c!==u;c+=4)Ki.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ru=class extends Bn{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new bp(this.times,this.values,this.getValueSize(),e)}};Ru.prototype.ValueTypeName="quaternion";Ru.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends Bn{constructor(e,n,i){super(e,n,i)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Su;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mp=class extends Bn{constructor(e,n,i,r){super(e,n,i,r)}};Mp.prototype.ValueTypeName="vector";var Tp=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sw=new Tp,Ep=class{constructor(e){this.manager=e!==void 0?e:sw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ep.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jd=new R,Qd=new Ki,Zi=new R,Dl=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jd,Qd,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jd,Qd,Zi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Jd,Qd,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jd,Qd,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};var Nu=class extends Dl{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}};var Qv="\\[\\]\\.:\\/",BO=new RegExp("["+Qv+"]","g"),ex="[^"+Qv+"]",zO="[^"+Qv.replace("\\.","")+"]",FO=/((?:WC+[\/:])*)/.source.replace("WC",ex),VO=/(WCOD+)?/.source.replace("WCOD",zO),GO=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ex),HO=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ex),kO=new RegExp("^"+FO+VO+GO+HO+"$"),WO=["material","materials","bones","map"],Fv=class{constructor(e,n,i){let r=i||Xe.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Xe=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(BO,"")}static parseTrackName(e){let n=kO.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);WO.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Fv;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y8=new Float32Array(1);var Vv=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}},BA=new we,Pl=class{constructor(e=new we(1/0,1/0),n=new we(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=BA.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,BA).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var XO=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qO=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,YO=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ZO=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jO=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,KO=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$O=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,JO=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QO=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,eL=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tL=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nL=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,iL=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,rL=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sL=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,aL=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,oL=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lL=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cL=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uL=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fL=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hL=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dL=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,pL=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mL=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gL=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yL=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vL=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xL=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_L="gl_FragColor = linearToOutputTexel( gl_FragColor );",SL=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bL=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ML=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TL=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,EL=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AL=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wL=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CL=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,RL=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,NL=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,DL=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,PL=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OL=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,LL=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,IL=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,UL=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,BL=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zL=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FL=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,VL=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GL=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,HL=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,kL=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,WL=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,XL=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qL=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,YL=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZL=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jL=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KL=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$L=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JL=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QL=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,eI=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tI=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nI=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iI=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rI=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sI=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aI=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,oI=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lI=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cI=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uI=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fI=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hI=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dI=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pI=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mI=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gI=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yI=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vI=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xI=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_I=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,SI=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bI=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MI=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,TI=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EI=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AI=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wI=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,CI=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,RI=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,NI=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DI=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,PI=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OI=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,LI=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,II=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,UI=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BI=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zI=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,FI=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,VI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,GI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,kI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WI=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XI=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YI=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KI=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$I=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,JI=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,QI=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,eU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nU=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iU=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rU=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sU=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aU=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oU=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lU=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cU=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uU=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,fU=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hU=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dU=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pU=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mU=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gU=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yU=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vU=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,xU=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_U=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SU=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bU=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,MU=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:XO,alphahash_pars_fragment:qO,alphamap_fragment:YO,alphamap_pars_fragment:ZO,alphatest_fragment:jO,alphatest_pars_fragment:KO,aomap_fragment:$O,aomap_pars_fragment:JO,batching_pars_vertex:QO,batching_vertex:eL,begin_vertex:tL,beginnormal_vertex:nL,bsdfs:iL,iridescence_fragment:rL,bumpmap_pars_fragment:sL,clipping_planes_fragment:aL,clipping_planes_pars_fragment:oL,clipping_planes_pars_vertex:lL,clipping_planes_vertex:cL,color_fragment:uL,color_pars_fragment:fL,color_pars_vertex:hL,color_vertex:dL,common:pL,defaultnormal_vertex:mL,displacementmap_pars_vertex:gL,displacementmap_vertex:yL,emissivemap_fragment:vL,emissivemap_pars_fragment:xL,colorspace_fragment:_L,colorspace_pars_fragment:SL,envmap_fragment:bL,envmap_common_pars_fragment:ML,envmap_pars_fragment:TL,envmap_pars_vertex:EL,envmap_physical_pars_fragment:UL,envmap_vertex:AL,fog_vertex:wL,fog_pars_vertex:CL,fog_fragment:RL,fog_pars_fragment:NL,gradientmap_pars_fragment:DL,lightmap_pars_fragment:PL,lights_lambert_fragment:OL,lights_lambert_pars_fragment:LL,lights_pars_begin:IL,lights_toon_fragment:BL,lights_toon_pars_fragment:zL,lights_phong_fragment:FL,lights_phong_pars_fragment:VL,lights_physical_fragment:GL,lights_physical_pars_fragment:HL,lights_fragment_begin:kL,lights_fragment_maps:WL,lights_fragment_end:XL,lightprobes_pars_fragment:qL,logdepthbuf_fragment:YL,logdepthbuf_pars_fragment:ZL,logdepthbuf_pars_vertex:jL,logdepthbuf_vertex:KL,map_fragment:$L,map_pars_fragment:JL,map_particle_fragment:QL,map_particle_pars_fragment:eI,metalnessmap_fragment:tI,metalnessmap_pars_fragment:nI,morphinstance_vertex:iI,morphcolor_vertex:rI,morphnormal_vertex:sI,morphtarget_pars_vertex:aI,morphtarget_vertex:oI,normal_fragment_begin:lI,normal_fragment_maps:cI,normal_pars_fragment:uI,normal_pars_vertex:fI,normal_vertex:hI,normalmap_pars_fragment:dI,clearcoat_normal_fragment_begin:pI,clearcoat_normal_fragment_maps:mI,clearcoat_pars_fragment:gI,iridescence_pars_fragment:yI,opaque_fragment:vI,packing:xI,premultiplied_alpha_fragment:_I,project_vertex:SI,dithering_fragment:bI,dithering_pars_fragment:MI,roughnessmap_fragment:TI,roughnessmap_pars_fragment:EI,shadowmap_pars_fragment:AI,shadowmap_pars_vertex:wI,shadowmap_vertex:CI,shadowmask_pars_fragment:RI,skinbase_vertex:NI,skinning_pars_vertex:DI,skinning_vertex:PI,skinnormal_vertex:OI,specularmap_fragment:LI,specularmap_pars_fragment:II,tonemapping_fragment:UI,tonemapping_pars_fragment:BI,transmission_fragment:zI,transmission_pars_fragment:FI,uv_pars_fragment:VI,uv_pars_vertex:GI,uv_vertex:HI,worldpos_vertex:kI,background_vert:WI,background_frag:XI,backgroundCube_vert:qI,backgroundCube_frag:YI,cube_vert:ZI,cube_frag:jI,depth_vert:KI,depth_frag:$I,distance_vert:JI,distance_frag:QI,equirect_vert:eU,equirect_frag:tU,linedashed_vert:nU,linedashed_frag:iU,meshbasic_vert:rU,meshbasic_frag:sU,meshlambert_vert:aU,meshlambert_frag:oU,meshmatcap_vert:lU,meshmatcap_frag:cU,meshnormal_vert:uU,meshnormal_frag:fU,meshphong_vert:hU,meshphong_frag:dU,meshphysical_vert:pU,meshphysical_frag:mU,meshtoon_vert:gU,meshtoon_frag:yU,points_vert:vU,points_frag:xU,shadow_vert:_U,shadow_frag:SU,sprite_vert:bU,sprite_frag:MU},G={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Q}},envmap:{envMap:{value:null},envMapRotation:{value:new Q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Q},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0},uvTransform:{value:new Q}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}}},aw={basic:{uniforms:rn([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:rn([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:rn([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:rn([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:rn([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new ye(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:rn([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:rn([G.points,G.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:rn([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:rn([G.common,G.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:rn([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:rn([G.sprite,G.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Q}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:rn([G.common,G.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:rn([G.lights,G.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};aw.physical={uniforms:rn([aw.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Q},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Q},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Q},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Q},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Q},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Q}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var TU=new Q;TU.set(-1,0,0,0,1,0,0,0,1);var MY={[kv]:"LINEAR_TONE_MAPPING",[Wv]:"REINHARD_TONE_MAPPING",[Xv]:"CINEON_TONE_MAPPING",[qv]:"ACES_FILMIC_TONE_MAPPING",[Zv]:"AGX_TONE_MAPPING",[jv]:"NEUTRAL_TONE_MAPPING",[Yv]:"CUSTOM_TONE_MAPPING"};var TY=new Float32Array(16),EY=new Float32Array(9),AY=new Float32Array(4);var wY={[kv]:"Linear",[Wv]:"Reinhard",[Xv]:"Cineon",[qv]:"ACESFilmic",[Zv]:"AgX",[jv]:"Neutral",[Yv]:"Custom"};var CY={[zA]:"SHADOWMAP_TYPE_PCF",[FA]:"SHADOWMAP_TYPE_VSM"};var RY={[YA]:"ENVMAP_MODE_REFRACTION"};var NY={[Hv]:"ENVMAP_BLENDING_MULTIPLY",[XA]:"ENVMAP_BLENDING_MIX",[qA]:"ENVMAP_BLENDING_ADD"};var EU=new Q;EU.set(-1,0,0,0,1,0,0,0,1);var DY=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var tx=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},Pu=class{constructor(){this.id=0,this.v1=new Rr,this.v2=new Rr,this.v3=new Rr,this.normalModel=new R,this.vertexNormalsModel=[new R,new R,new R],this.vertexNormalsLength=0,this.color=new ye,this.material=null,this.uvs=[new we,new we,new we],this.z=0,this.renderOrder=0}},Rr=class{constructor(){this.position=new R,this.positionWorld=new R,this.positionScreen=new xn,this.visible=!0}copy(e){this.positionWorld.copy(e.positionWorld),this.positionScreen.copy(e.positionScreen)}},Ou=class{constructor(){this.id=0,this.v1=new Rr,this.v2=new Rr,this.vertexColors=[new ye,new ye],this.material=null,this.z=0,this.renderOrder=0}},Lu=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new we,this.material=null,this.renderOrder=0}},wp=class{constructor(){let e,n,i=0,r,s,a=0,o,l,c=0,u,d,h=0,f,p,y=0,S,m=[],g=[],v={objects:[],lights:[],elements:[]},_=new R,b=new xn,A=new Si(new R(-1,-1,-1),new R(1,1,1)),M=new Si,T=new Array(3),N=new Je,C=new Je,E=new Je,B=new Au,x=[],I=[],w=[],V=[],X=[],re=[],le=new xn,Le=new xn,nt=new xn,_t=[],ce=[null,null,null],gt=[{sign:1},{sign:-1}];function Me(){let D=[],L=[],z=[],F=null,U=new Q;function K(H){F=H,U.getNormalMatrix(F.matrixWorld),D.length=0,L.length=0,z.length=0}function q(H){let te=H.position,Y=H.positionWorld,ve=H.positionScreen;Y.copy(te).applyMatrix4(S),ve.copy(Y).applyMatrix4(C);let it=1/ve.w;ve.x*=it,ve.y*=it,ve.z*=it,H.visible=ve.x>=-1&&ve.x<=1&&ve.y>=-1&&ve.y<=1&&ve.z>=-1&&ve.z<=1}function ee(H,te,Y){r=sn(),r.position.set(H,te,Y),q(r)}function Ie(H,te,Y){D.push(H,te,Y)}function Z(H,te,Y){L.push(H,te,Y)}function ie(H,te){z.push(H,te)}function j(H,te,Y){return H.visible===!0||te.visible===!0||Y.visible===!0?!0:(T[0]=H.positionScreen,T[1]=te.positionScreen,T[2]=Y.positionScreen,A.intersectsBox(M.setFromPoints(T)))}function J(H,te,Y){return(Y.positionScreen.x-H.positionScreen.x)*(te.positionScreen.y-H.positionScreen.y)-(Y.positionScreen.y-H.positionScreen.y)*(te.positionScreen.x-H.positionScreen.x)<0}function Ce(H,te){let Y=I[H],ve=I[te];Y.positionScreen.copy(Y.position).applyMatrix4(E),ve.positionScreen.copy(ve.position).applyMatrix4(E),Dr(Y.positionScreen,ve.positionScreen)===!0&&(Y.positionScreen.multiplyScalar(1/Y.positionScreen.w),ve.positionScreen.multiplyScalar(1/ve.positionScreen.w),u=bi(),u.id=F.id,u.v1.copy(Y),u.v2.copy(ve),u.z=Math.max(Y.positionScreen.z,ve.positionScreen.z),u.renderOrder=F.renderOrder,u.material=F.material,F.material.vertexColors&&(u.vertexColors[0].fromArray(L,H*3),u.vertexColors[1].fromArray(L,te*3)),v.elements.push(u))}function k(H,te,Y,ve){let it=I[H],Ft=I[te],on=I[Y],ni=it.positionScreen.w,Pr=Ft.positionScreen.w,ln=on.positionScreen.w,$i=ni*(it.positionScreen.z+1),sx=Pr*(Ft.positionScreen.z+1),ax=ln*(on.positionScreen.z+1),ox=ni*(1-it.positionScreen.z),lx=Pr*(1-Ft.positionScreen.z),cx=ln*(1-on.positionScreen.z);if($i<0&&sx<0&&ax<0||ox<0&&lx<0&&cx<0)return;if($i>=0&&sx>=0&&ax>=0&&ox>=0&&lx>=0&&cx>=0){if(j(it,Ft,on)===!1)return;if(ve.side===Ap||J(it,Ft,on)===!0){o=an(),o.id=F.id,o.v1.copy(it),o.v2.copy(Ft),o.v3.copy(on),o.z=(it.positionScreen.z+Ft.positionScreen.z+on.positionScreen.z)/3,o.renderOrder=F.renderOrder,_.subVectors(on.position,Ft.position),b.subVectors(it.position,Ft.position),_.cross(b),o.normalModel.copy(_),o.normalModel.applyMatrix3(U).normalize();for(let wt=0;wt<3;wt++){let ii=o.vertexNormalsModel[wt];ii.fromArray(D,arguments[wt]*3),ii.applyMatrix3(U).normalize(),o.uvs[wt].fromArray(z,arguments[wt]*2)}o.vertexNormalsLength=3,o.material=ve,ve.vertexColors&&o.color.fromArray(L,H*3),v.elements.push(o)}return}le.set(it.positionScreen.x*ni,it.positionScreen.y*ni,it.positionScreen.z*ni,ni),Le.set(Ft.positionScreen.x*Pr,Ft.positionScreen.y*Pr,Ft.positionScreen.z*Pr,Pr),nt.set(on.positionScreen.x*ln,on.positionScreen.y*ln,on.positionScreen.z*ln,ln),ce[0]=le,ce[1]=Le,ce[2]=nt;let Rp=Nr(ce);if(!(Rp<3)){for(let wt=0;wt<Rp;wt++){let ii=m[wt],ri=_t[wt];ri||(ri=new Rr,_t[wt]=ri);let zs=1/ii.w;ri.positionScreen.set(ii.x*zs,ii.y*zs,ii.z*zs,1),ri.positionWorld.copy(it.positionWorld),ri.visible=!0}for(let wt=1;wt<Rp-1;wt++){let ii=_t[0],ri=_t[wt],zs=_t[wt+1];if(ve.side===Ap||J(ii,ri,zs)===!0){o=an(),o.id=F.id,o.v1.copy(ii),o.v2.copy(ri),o.v3.copy(zs),o.z=(ii.positionScreen.z+ri.positionScreen.z+zs.positionScreen.z)/3,o.renderOrder=F.renderOrder,_.subVectors(on.position,Ft.position),b.subVectors(it.position,Ft.position),_.cross(b),o.normalModel.copy(_),o.normalModel.applyMatrix3(U).normalize();for(let Ua=0;Ua<3;Ua++){let ux=o.vertexNormalsModel[Ua];ux.fromArray(D,arguments[Ua]*3),ux.applyMatrix3(U).normalize(),o.uvs[Ua].fromArray(z,arguments[Ua]*2)}o.vertexNormalsLength=3,o.material=ve,ve.vertexColors&&o.color.fromArray(L,H*3),v.elements.push(o)}}}}return{setObject:K,projectVertex:q,checkTriangleVisibility:j,checkBackfaceCulling:J,pushVertex:ee,pushNormal:Ie,pushColor:Z,pushUv:ie,pushLine:Ce,pushTriangle:k}}let We=new Me;function zn(D){if(D.visible===!1)return;if(D.isLight)v.lights.push(D);else if(D.isMesh||D.isLine||D.isPoints){if(D.material.visible===!1||D.frustumCulled===!0&&B.intersectsObject(D)===!1)return;me(D)}else if(D.isSprite){if(D.material.visible===!1||D.frustumCulled===!0&&B.intersectsSprite(D)===!1)return;me(D)}let L=D.children;for(let z=0,F=L.length;z<F;z++)zn(L[z])}function me(D){e=ct(),e.id=D.id,e.object=D,_.setFromMatrixPosition(D.matrixWorld),_.applyMatrix4(C),e.z=_.z,e.renderOrder=D.renderOrder,v.objects.push(e)}this.projectScene=function(D,L,z,F){l=0,d=0,p=0,v.elements.length=0,D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),N.copy(L.matrixWorldInverse),C.multiplyMatrices(L.projectionMatrix,N),B.setFromProjectionMatrix(C),n=0,v.objects.length=0,v.lights.length=0,zn(D),z===!0&&v.objects.sort(_n);let U=v.objects;for(let K=0,q=U.length;K<q;K++){let ee=U[K].object,Ie=ee.geometry;if(We.setObject(ee),S=ee.matrixWorld,s=0,ee.isMesh){let Z=ee.material,ie=Array.isArray(Z),j=Ie.attributes,J=Ie.groups;if(j.position===void 0)continue;let Ce=j.position.array;for(let k=0,H=Ce.length;k<H;k+=3){let te=Ce[k],Y=Ce[k+1],ve=Ce[k+2],it=Ie.morphAttributes.position;if(it!==void 0){let Ft=Ie.morphTargetsRelative,on=ee.morphTargetInfluences;for(let ni=0,Pr=it.length;ni<Pr;ni++){let ln=on[ni];if(ln===0)continue;let $i=it[ni];Ft?(te+=$i.getX(k/3)*ln,Y+=$i.getY(k/3)*ln,ve+=$i.getZ(k/3)*ln):(te+=($i.getX(k/3)-Ce[k])*ln,Y+=($i.getY(k/3)-Ce[k+1])*ln,ve+=($i.getZ(k/3)-Ce[k+2])*ln)}}We.pushVertex(te,Y,ve)}if(j.normal!==void 0){let k=j.normal.array;for(let H=0,te=k.length;H<te;H+=3)We.pushNormal(k[H],k[H+1],k[H+2])}if(j.color!==void 0){let k=j.color.array;for(let H=0,te=k.length;H<te;H+=3)We.pushColor(k[H],k[H+1],k[H+2])}if(j.uv!==void 0){let k=j.uv.array;for(let H=0,te=k.length;H<te;H+=2)We.pushUv(k[H],k[H+1])}if(Ie.index!==null){let k=Ie.index.array;if(J.length>0)for(let H=0;H<J.length;H++){let te=J[H];if(Z=ie===!0?ee.material[te.materialIndex]:ee.material,Z!==void 0)for(let Y=te.start,ve=te.start+te.count;Y<ve;Y+=3)We.pushTriangle(k[Y],k[Y+1],k[Y+2],Z)}else for(let H=0,te=k.length;H<te;H+=3)We.pushTriangle(k[H],k[H+1],k[H+2],Z)}else if(J.length>0)for(let k=0;k<J.length;k++){let H=J[k];if(Z=ie===!0?ee.material[H.materialIndex]:ee.material,Z!==void 0)for(let te=H.start,Y=H.start+H.count;te<Y;te+=3)We.pushTriangle(te,te+1,te+2,Z)}else for(let k=0,H=Ce.length/3;k<H;k+=3)We.pushTriangle(k,k+1,k+2,Z)}else if(ee.isLine){E.multiplyMatrices(C,S);let Z=Ie.attributes;if(Z.position!==void 0){let ie=Z.position.array;for(let j=0,J=ie.length;j<J;j+=3)We.pushVertex(ie[j],ie[j+1],ie[j+2]);if(Z.color!==void 0){let j=Z.color.array;for(let J=0,Ce=j.length;J<Ce;J+=3)We.pushColor(j[J],j[J+1],j[J+2])}if(Ie.index!==null){let j=Ie.index.array;for(let J=0,Ce=j.length;J<Ce;J+=2)We.pushLine(j[J],j[J+1])}else{let j=ee.isLineSegments?2:1;for(let J=0,Ce=ie.length/3-1;J<Ce;J+=j)We.pushLine(J,J+1)}}}else if(ee.isPoints){E.multiplyMatrices(C,S);let Z=Ie.attributes;if(Z.position!==void 0){let ie=Z.position.array;for(let j=0,J=ie.length;j<J;j+=3)b.set(ie[j],ie[j+1],ie[j+2],1),b.applyMatrix4(E),qt(b,ee,L)}}else ee.isSprite&&(ee.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,ee.matrixWorld),b.set(S.elements[12],S.elements[13],S.elements[14],1),b.applyMatrix4(C),qt(b,ee,L))}return F===!0&&v.elements.sort(_n),v};function qt(D,L,z){let F=1/D.w;D.z*=F,D.z>=-1&&D.z<=1&&(f=Mi(),f.id=L.id,f.x=D.x*F,f.y=D.y*F,f.z=D.z,f.renderOrder=L.renderOrder,f.object=L,f.rotation=L.rotation,f.scale.x=L.scale.x*Math.abs(f.x-(D.x+z.projectionMatrix.elements[0])/(D.w+z.projectionMatrix.elements[12])),f.scale.y=L.scale.y*Math.abs(f.y-(D.y+z.projectionMatrix.elements[5])/(D.w+z.projectionMatrix.elements[13])),f.material=L.material,v.elements.push(f))}function ct(){if(n===i){let D=new tx;return x.push(D),i++,n++,D}return x[n++]}function sn(){if(s===a){let D=new Rr;return I.push(D),a++,s++,D}return I[s++]}function an(){if(l===c){let D=new Pu;return w.push(D),c++,l++,D}return w[l++]}function bi(){if(d===h){let D=new Ou;return V.push(D),h++,d++,D}return V[d++]}function Mi(){if(p===y){let D=new Lu;return X.push(D),y++,p++,D}return X[p++]}function _n(D,L){return D.renderOrder!==L.renderOrder?D.renderOrder-L.renderOrder:D.z!==L.z?L.z-D.z:D.id!==L.id?D.id-L.id:0}function Nr(D){m[0]=D[0],m[1]=D[1],m[2]=D[2];let L=3,z=0;for(let F=0;F<gt.length;F++){let U=gt[F];if(z=0,L===0)break;for(let q=0;q<L;q++){let ee=m[q],Ie=m[(q+1)%L],Z=U.sign*ee.z+ee.w,ie=U.sign*Ie.z+Ie.w,j=Z>=0,J=ie>=0;if(j&&J)g[z++]=ee;else if(j&&!J){g[z++]=ee;let Ce=Z/(Z-ie),k=re[z];k||(k=new xn,re[z]=k),k.lerpVectors(ee,Ie,Ce),g[z++]=k}else if(!j&&J){let Ce=Z/(Z-ie),k=re[z];k||(k=new xn,re[z]=k),k.lerpVectors(ee,Ie,Ce),g[z++]=k}}let K=m;m=g,g=K,L=z}return L}function Dr(D,L){let z=0,F=1,U=D.z+D.w,K=L.z+L.w,q=-D.z+D.w,ee=-L.z+L.w;return U>=0&&K>=0&&q>=0&&ee>=0?!0:U<0&&K<0||q<0&&ee<0?!1:(U<0?z=Math.max(z,U/(U-K)):K<0&&(F=Math.min(F,U/(U-K))),q<0?z=Math.max(z,q/(q-ee)):ee<0&&(F=Math.min(F,q/(q-ee))),F<z?!1:(D.lerp(L,z),L.lerp(D,1-F),!0))}}};var Cp=class{constructor(){let e,n,i,r,s,a,o,l,c,u,d,h=0,f=0,p=0,y=null,S=1,m,g,v=this,_=new Pl,b=new Pl,A=new ye,M=new ye,T=new ye,N=new ye,C=new ye,E=new ye,B=new R,x=new R,I=new R,w=new R,V=new Q,X=new Je,re=new Je,le=[],Le=[],nt=[],_t=new wp,ce=document.createElementNS("http://www.w3.org/2000/svg","svg");this.domElement=ce,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=vn,this.info={render:{vertices:0,faces:0}},this.setQuality=function(D){switch(D){case"high":S=1;break;case"low":S=0;break}},this.setClearColor=function(D){E.set(D)},this.setPixelRatio=function(){},this.setSize=function(D,L){r=D,s=L,a=r/2,o=s/2,ce.setAttribute("viewBox",-a+" "+-o+" "+r+" "+s),ce.setAttribute("width",r),ce.setAttribute("height",s),_.min.set(-a,-o),_.max.set(a,o)},this.getSize=function(){return{width:r,height:s}},this.setPrecision=function(D){y=D};function gt(){for(h=0;ce.childNodes.length>0;)ce.removeChild(ce.childNodes[0])}function Me(D){return y!==null?D.toFixed(y):D}function We(D,L){let z=D.data.renderOrder!==void 0?D.data.renderOrder:0,F=L.data.renderOrder!==void 0?L.data.renderOrder:0;if(z!==F)return z-F;{let U=D.data.z!==void 0?D.data.z:0;return(L.data.z!==void 0?L.data.z:0)-U}}this.clear=function(){gt(),ce.style.backgroundColor=E.getStyle(v.outputColorSpace)},this.render=function(D,L){if(!(L instanceof Dl)){console.error("THREE.SVGRenderer.render: camera is not an instance of Camera.");return}let z=D.background;z&&z.isColor?(gt(),ce.style.backgroundColor=z.getStyle(v.outputColorSpace)):this.autoClear===!0&&this.clear(),v.info.render.vertices=0,v.info.render.faces=0,X.copy(L.matrixWorldInverse),re.multiplyMatrices(L.projectionMatrix,X),e=_t.projectScene(D,L,this.sortObjects,this.sortElements),n=e.elements,i=e.lights,V.getNormalMatrix(L.matrixWorldInverse),zn(i),p=0;for(let F=0,U=n.length;F<U;F++){let K=n[F],q=K.material;q===void 0||q.opacity===0||Dr(p++,"element",K,q)}f=0,D.traverseVisible(function(F){if(F.isSVGObject){if(B.setFromMatrixPosition(F.matrixWorld),B.applyMatrix4(re),B.z<-1||B.z>1)return;let U=B.x*a,K=-B.y*o,q=Nr(f++);q.node=F.node,q.x=U,q.y=K,q.z=B.z,q.renderOrder=F.renderOrder,Dr(p++,"svgObject",q,null)}}),nt.length=p,this.sortElements&&f>0&&nt.sort(We),m="",g="";for(let F=0;F<p;F++){let U=nt[F];if(U.type==="svgObject"){Mi();let K=U.data,q=K.node;q.setAttribute("transform","translate("+K.x+","+K.y+")"),ce.appendChild(q)}else{let K=U.data,q=U.material;b.makeEmpty(),K instanceof Lu?(l=K,l.x*=a,l.y*=-o,qt(l,K,q)):K instanceof Ou?(l=K.v1,c=K.v2,l.positionScreen.x*=a,l.positionScreen.y*=-o,c.positionScreen.x*=a,c.positionScreen.y*=-o,b.setFromPoints([l.positionScreen,c.positionScreen]),_.intersectsBox(b)===!0&&ct(l,c,q)):K instanceof Pu&&(l=K.v1,c=K.v2,u=K.v3,l.positionScreen.x*=a,l.positionScreen.y*=-o,c.positionScreen.x*=a,c.positionScreen.y*=-o,u.positionScreen.x*=a,u.positionScreen.y*=-o,this.overdraw>0&&(an(l.positionScreen,c.positionScreen,this.overdraw),an(c.positionScreen,u.positionScreen,this.overdraw),an(u.positionScreen,l.positionScreen,this.overdraw)),b.setFromPoints([l.positionScreen,c.positionScreen,u.positionScreen]),_.intersectsBox(b)===!0&&sn(l,c,u,K,q))}}Mi()};function zn(D){T.setRGB(0,0,0),N.setRGB(0,0,0),C.setRGB(0,0,0);for(let L=0,z=D.length;L<z;L++){let F=D[L],U=F.color;F.isAmbientLight?(T.r+=U.r,T.g+=U.g,T.b+=U.b):F.isDirectionalLight?(N.r+=U.r,N.g+=U.g,N.b+=U.b):F.isPointLight&&(C.r+=U.r,C.g+=U.g,C.b+=U.b)}}function me(D,L,z,F){for(let U=0,K=D.length;U<K;U++){let q=D[U],ee=q.color;if(q.isDirectionalLight){let Ie=B.setFromMatrixPosition(q.matrixWorld).sub(x.setFromMatrixPosition(q.target.matrixWorld)).normalize(),Z=z.dot(Ie);if(Z<=0)continue;Z*=q.intensity,F.r+=ee.r*Z,F.g+=ee.g*Z,F.b+=ee.b*Z}else if(q.isPointLight){let Ie=B.setFromMatrixPosition(q.matrixWorld),Z=z.dot(B.subVectors(Ie,L).normalize());if(Z<=0||(Z*=q.distance==0?1:1-Math.min(L.distanceTo(Ie)/q.distance,1),Z==0))continue;Z*=q.intensity,F.r+=ee.r*Z,F.g+=ee.g*Z,F.b+=ee.b*Z}}}function qt(D,L,z){let F=L.scale.x*a,U=L.scale.y*o;z.isPointsMaterial&&(F*=z.size,U*=z.size);let K="M"+Me(D.x-F*.5)+","+Me(D.y-U*.5)+"h"+Me(F)+"v"+Me(U)+"h"+Me(-F)+"z",q="";(z.isSpriteMaterial||z.isPointsMaterial)&&(q="fill:"+z.color.getStyle(v.outputColorSpace)+";fill-opacity:"+z.opacity),bi(q,K)}function ct(D,L,z){let F="M"+Me(D.positionScreen.x)+","+Me(D.positionScreen.y)+"L"+Me(L.positionScreen.x)+","+Me(L.positionScreen.y);if(z.isLineBasicMaterial){let U="fill:none;stroke:"+z.color.getStyle(v.outputColorSpace)+";stroke-opacity:"+z.opacity+";stroke-width:"+z.linewidth+";stroke-linecap:"+z.linecap;z.isLineDashedMaterial&&(U=U+";stroke-dasharray:"+z.dashSize+","+z.gapSize),bi(U,F)}}function sn(D,L,z,F,U){v.info.render.vertices+=3,v.info.render.faces++;let K="M"+Me(D.positionScreen.x)+","+Me(D.positionScreen.y)+"L"+Me(L.positionScreen.x)+","+Me(L.positionScreen.y)+"L"+Me(z.positionScreen.x)+","+Me(z.positionScreen.y)+"z",q="";U.isMeshBasicMaterial?(A.copy(U.color),U.vertexColors&&A.multiply(F.color)):U.isMeshLambertMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial?(M.copy(U.color),U.vertexColors&&M.multiply(F.color),A.copy(T),I.copy(D.positionWorld).add(L.positionWorld).add(z.positionWorld).divideScalar(3),me(i,I,F.normalModel,A),A.multiply(M).add(U.emissive)):U.isMeshNormalMaterial&&(w.copy(F.normalModel).applyMatrix3(V).normalize(),A.setRGB(w.x,w.y,w.z).multiplyScalar(.5).addScalar(.5)),U.wireframe?q="fill:none;stroke:"+A.getStyle(v.outputColorSpace)+";stroke-opacity:"+U.opacity+";stroke-width:"+U.wireframeLinewidth+";stroke-linecap:"+U.wireframeLinecap+";stroke-linejoin:"+U.wireframeLinejoin:q="fill:"+A.getStyle(v.outputColorSpace)+";fill-opacity:"+U.opacity,bi(q,K)}function an(D,L,z){let F=L.x-D.x,U=L.y-D.y,K=F*F+U*U;if(K===0)return;let q=z/Math.sqrt(K);F*=q,U*=q,L.x+=F,L.y+=U,D.x-=F,D.y-=U}function bi(D,L){g===D?m+=L:(Mi(),g=D,m=L)}function Mi(){m&&(d=_n(h++),d.setAttribute("d",m),d.setAttribute("style",g),ce.appendChild(d)),m="",g=""}function _n(D){let L=le[D];return L===void 0&&(L=document.createElementNS("http://www.w3.org/2000/svg","path"),S==0&&L.setAttribute("shape-rendering","crispEdges"),le[D]=L),L}function Nr(D){let L=Le[D];return L===void 0&&(L={node:null,x:0,y:0,z:0,renderOrder:0},Le[D]=L),L}function Dr(D,L,z,F){let U=nt[D];return U===void 0?(U={type:L,data:z,material:F},nt[D]=U,U):(U.type=L,U.data=z,U.material=F,U)}}};var Oa=document.querySelector("#chapter-compare"),nx=document.querySelector("#hero-sample"),rx=document.createElement("span");rx.className="ob-mui-host";Oa.before(rx);var wU=xs({palette:{mode:"dark",primary:{main:"#d9bbff"}},typography:{fontFamily:"Manrope Variable, system-ui, sans-serif",button:{textTransform:"none",fontWeight:700}},shape:{borderRadius:10}});function CU(){let[t,e]=Ia.default.useState(Oa.getAttribute("aria-expanded")==="true");return Ia.default.useEffect(()=>{let n=new MutationObserver(()=>e(Oa.getAttribute("aria-expanded")==="true"));return n.observe(Oa,{attributes:!0,attributeFilter:["aria-expanded"]}),Oa.classList.add("ob-enhanced"),nx.classList.add("ob-enhanced"),()=>{n.disconnect(),Oa.classList.remove("ob-enhanced"),nx.classList.remove("ob-enhanced")}},[]),Ia.default.createElement(Dd,{theme:wU},Ia.default.createElement(Nd,{variant:"outlined","aria-expanded":t,"aria-controls":"branch-details",onClick:()=>Oa.click()},t?"Close comparison":"Compare paths"),Ia.default.createElement(Nd,{component:"a",href:"#tool",onClick:n=>{n.preventDefault(),nx.click()}},"Open full trace \u2197"))}(0,ow.createRoot)(rx).render(Ia.default.createElement(CU,null));var La=document.getElementById("ob-3d"),ix=matchMedia("(prefers-reduced-motion: reduce)"),GY=[...document.querySelectorAll(".ob-node-controls button")],RU=[...document.querySelectorAll(".pf-stage-list [role=tab]")],NU=document.querySelector("#ob-stage"),DU=["01 / File read","02 / State mapped","03 / Accepted branch","04 / Rejected branch"],lw=()=>Math.max(0,RU.findIndex(t=>t.getAttribute("aria-selected")==="true"));new MutationObserver(()=>{let t=lw();NU.textContent=DU[t],La.dataset.route=t}).observe(document.querySelector(".pf-stage-list"),{subtree:!0,attributes:!0,attributeFilter:["aria-selected"]});var Ol;try{Ol=new Cp}catch{}if(Ol){let l=function(d){let h=lw();r.forEach((p,y)=>p.opacity=y===0||h===y+1?1:.38),s.visible=!ix.matches;let f=i[h<2?0:h-1];s.position.copy(f.getPoint(d%3e3/3e3)),Ol.render(t,e)},c=function(d){l(d),a=requestAnimationFrame(c)},u=function(){cancelAnimationFrame(a),l(performance.now()),o&&!ix.matches&&!document.hidden&&(a=requestAnimationFrame(c))},t=new bu,e=new Nu(0,500,180,0,.1,100);e.position.z=10;let n=(d,h)=>new R(d,180-h,0),i=[new Pa(n(54,90),n(100,90),n(175,90),n(225,90)),new Pa(n(225,90),n(310,90),n(307,42),n(447,42)),new Pa(n(225,90),n(310,90),n(307,139),n(447,139))],r=i.map((d,h)=>{let f=new Nl({color:[14401791,11906559,15115260][h],transparent:!0,linewidth:2.5});return t.add(new wu(new Ls().setFromPoints(d.getPoints(36)),f)),f}),s=new Eu(new Cu(3.7,12),new Rl({color:16377599}));t.add(s),Ol.domElement.classList.add("ob-rendered"),La.append(Ol.domElement),La.classList.add("ob-live");let a=0,o=!1;new ResizeObserver(()=>{Ol.setSize(La.clientWidth||500,La.clientHeight||180),u()}).observe(La),new IntersectionObserver(d=>{o=d[0].isIntersecting,u()}).observe(La),new MutationObserver(u).observe(document.querySelector(".pf-stage-list"),{subtree:!0,attributes:!0,attributeFilter:["aria-selected"]}),ix.addEventListener("change",u),document.addEventListener("visibilitychange",u)}})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-is/cjs/react-is.production.js:
  (**
   * @license React
   * react-is.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-is/cjs/react-is.production.min.js:
  (** @license React v16.13.1
   * react-is.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

@mui/styled-engine/index.mjs:
  (**
   * @mui/styled-engine v9.6.0
   *
   * @license MIT
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

@mui/private-theming/index.mjs:
  (**
   * @mui/private-theming v9.6.0
   *
   * @license MIT
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

@mui/system/index.mjs:
  (**
   * @mui/system v9.6.0
   *
   * @license MIT
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
