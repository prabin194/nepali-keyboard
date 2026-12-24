"use strict";
var NepaliKeyboard = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/react/cjs/react.production.js
  var require_react_production = __commonJS({
    "node_modules/react/cjs/react.production.js"(exports) {
      "use strict";
      var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element");
      var REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
      var REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
      var REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler");
      var REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer");
      var REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context");
      var REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense");
      var REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo");
      var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
      var REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity");
      var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
      function getIteratorFn(maybeIterable) {
        if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
        maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
        return "function" === typeof maybeIterable ? maybeIterable : null;
      }
      var ReactNoopUpdateQueue = {
        isMounted: function() {
          return false;
        },
        enqueueForceUpdate: function() {
        },
        enqueueReplaceState: function() {
        },
        enqueueSetState: function() {
        }
      };
      var assign = Object.assign;
      var emptyObject = {};
      function Component(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      Component.prototype.isReactComponent = {};
      Component.prototype.setState = function(partialState, callback) {
        if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
          throw Error(
            "takes an object of state variables to update or a function which returns an object of state variables."
          );
        this.updater.enqueueSetState(this, partialState, callback, "setState");
      };
      Component.prototype.forceUpdate = function(callback) {
        this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
      };
      function ComponentDummy() {
      }
      ComponentDummy.prototype = Component.prototype;
      function PureComponent(props, context, updater) {
        this.props = props;
        this.context = context;
        this.refs = emptyObject;
        this.updater = updater || ReactNoopUpdateQueue;
      }
      var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
      pureComponentPrototype.constructor = PureComponent;
      assign(pureComponentPrototype, Component.prototype);
      pureComponentPrototype.isPureReactComponent = true;
      var isArrayImpl = Array.isArray;
      function noop() {
      }
      var ReactSharedInternals = { H: null, A: null, T: null, S: null };
      var hasOwnProperty = Object.prototype.hasOwnProperty;
      function ReactElement(type, key, props) {
        var refProp = props.ref;
        return {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          ref: void 0 !== refProp ? refProp : null,
          props
        };
      }
      function cloneAndReplaceKey(oldElement, newKey) {
        return ReactElement(oldElement.type, newKey, oldElement.props);
      }
      function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      function escape(key) {
        var escaperLookup = { "=": "=0", ":": "=2" };
        return "$" + key.replace(/[=:]/g, function(match) {
          return escaperLookup[match];
        });
      }
      var userProvidedKeyEscapeRegex = /\/+/g;
      function getElementKey(element, index) {
        return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
      }
      function resolveThenable(thenable) {
        switch (thenable.status) {
          case "fulfilled":
            return thenable.value;
          case "rejected":
            throw thenable.reason;
          default:
            switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
              function(fulfilledValue) {
                "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
              },
              function(error) {
                "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
              }
            )), thenable.status) {
              case "fulfilled":
                return thenable.value;
              case "rejected":
                throw thenable.reason;
            }
        }
        throw thenable;
      }
      function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
        var type = typeof children;
        if ("undefined" === type || "boolean" === type) children = null;
        var invokeCallback = false;
        if (null === children) invokeCallback = true;
        else
          switch (type) {
            case "bigint":
            case "string":
            case "number":
              invokeCallback = true;
              break;
            case "object":
              switch (children.$$typeof) {
                case REACT_ELEMENT_TYPE:
                case REACT_PORTAL_TYPE:
                  invokeCallback = true;
                  break;
                case REACT_LAZY_TYPE:
                  return invokeCallback = children._init, mapIntoArray(
                    invokeCallback(children._payload),
                    array,
                    escapedPrefix,
                    nameSoFar,
                    callback
                  );
              }
          }
        if (invokeCallback)
          return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
            return c;
          })) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(
            callback,
            escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(
              userProvidedKeyEscapeRegex,
              "$&/"
            ) + "/") + invokeCallback
          )), array.push(callback)), 1;
        invokeCallback = 0;
        var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
        if (isArrayImpl(children))
          for (var i = 0; i < children.length; i++)
            nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if (i = getIteratorFn(children), "function" === typeof i)
          for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
            nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
              nameSoFar,
              array,
              escapedPrefix,
              type,
              callback
            );
        else if ("object" === type) {
          if ("function" === typeof children.then)
            return mapIntoArray(
              resolveThenable(children),
              array,
              escapedPrefix,
              nameSoFar,
              callback
            );
          array = String(children);
          throw Error(
            "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
          );
        }
        return invokeCallback;
      }
      function mapChildren(children, func, context) {
        if (null == children) return children;
        var result = [], count = 0;
        mapIntoArray(children, result, "", "", function(child) {
          return func.call(context, child, count++);
        });
        return result;
      }
      function lazyInitializer(payload) {
        if (-1 === payload._status) {
          var ctor = payload._result;
          ctor = ctor();
          ctor.then(
            function(moduleObject) {
              if (0 === payload._status || -1 === payload._status)
                payload._status = 1, payload._result = moduleObject;
            },
            function(error) {
              if (0 === payload._status || -1 === payload._status)
                payload._status = 2, payload._result = error;
            }
          );
          -1 === payload._status && (payload._status = 0, payload._result = ctor);
        }
        if (1 === payload._status) return payload._result.default;
        throw payload._result;
      }
      var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
        if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
          var event = new window.ErrorEvent("error", {
            bubbles: true,
            cancelable: true,
            message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
            error
          });
          if (!window.dispatchEvent(event)) return;
        } else if ("object" === typeof process && "function" === typeof process.emit) {
          process.emit("uncaughtException", error);
          return;
        }
        console.error(error);
      };
      var Children = {
        map: mapChildren,
        forEach: function(children, forEachFunc, forEachContext) {
          mapChildren(
            children,
            function() {
              forEachFunc.apply(this, arguments);
            },
            forEachContext
          );
        },
        count: function(children) {
          var n = 0;
          mapChildren(children, function() {
            n++;
          });
          return n;
        },
        toArray: function(children) {
          return mapChildren(children, function(child) {
            return child;
          }) || [];
        },
        only: function(children) {
          if (!isValidElement(children))
            throw Error(
              "React.Children.only expected to receive a single React element child."
            );
          return children;
        }
      };
      exports.Activity = REACT_ACTIVITY_TYPE;
      exports.Children = Children;
      exports.Component = Component;
      exports.Fragment = REACT_FRAGMENT_TYPE;
      exports.Profiler = REACT_PROFILER_TYPE;
      exports.PureComponent = PureComponent;
      exports.StrictMode = REACT_STRICT_MODE_TYPE;
      exports.Suspense = REACT_SUSPENSE_TYPE;
      exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
      exports.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(size) {
          return ReactSharedInternals.H.useMemoCache(size);
        }
      };
      exports.cache = function(fn) {
        return function() {
          return fn.apply(null, arguments);
        };
      };
      exports.cacheSignal = function() {
        return null;
      };
      exports.cloneElement = function(element, config, children) {
        if (null === element || void 0 === element)
          throw Error(
            "The argument must be a React element, but you passed " + element + "."
          );
        var props = assign({}, element.props), key = element.key;
        if (null != config)
          for (propName in void 0 !== config.key && (key = "" + config.key), config)
            !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
        var propName = arguments.length - 2;
        if (1 === propName) props.children = children;
        else if (1 < propName) {
          for (var childArray = Array(propName), i = 0; i < propName; i++)
            childArray[i] = arguments[i + 2];
          props.children = childArray;
        }
        return ReactElement(element.type, key, props);
      };
      exports.createContext = function(defaultValue) {
        defaultValue = {
          $$typeof: REACT_CONTEXT_TYPE,
          _currentValue: defaultValue,
          _currentValue2: defaultValue,
          _threadCount: 0,
          Provider: null,
          Consumer: null
        };
        defaultValue.Provider = defaultValue;
        defaultValue.Consumer = {
          $$typeof: REACT_CONSUMER_TYPE,
          _context: defaultValue
        };
        return defaultValue;
      };
      exports.createElement = function(type, config, children) {
        var propName, props = {}, key = null;
        if (null != config)
          for (propName in void 0 !== config.key && (key = "" + config.key), config)
            hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
        var childrenLength = arguments.length - 2;
        if (1 === childrenLength) props.children = children;
        else if (1 < childrenLength) {
          for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
            childArray[i] = arguments[i + 2];
          props.children = childArray;
        }
        if (type && type.defaultProps)
          for (propName in childrenLength = type.defaultProps, childrenLength)
            void 0 === props[propName] && (props[propName] = childrenLength[propName]);
        return ReactElement(type, key, props);
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(render) {
        return { $$typeof: REACT_FORWARD_REF_TYPE, render };
      };
      exports.isValidElement = isValidElement;
      exports.lazy = function(ctor) {
        return {
          $$typeof: REACT_LAZY_TYPE,
          _payload: { _status: -1, _result: ctor },
          _init: lazyInitializer
        };
      };
      exports.memo = function(type, compare) {
        return {
          $$typeof: REACT_MEMO_TYPE,
          type,
          compare: void 0 === compare ? null : compare
        };
      };
      exports.startTransition = function(scope) {
        var prevTransition = ReactSharedInternals.T, currentTransition = {};
        ReactSharedInternals.T = currentTransition;
        try {
          var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
          null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
          "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
        } catch (error) {
          reportGlobalError(error);
        } finally {
          null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
        }
      };
      exports.unstable_useCacheRefresh = function() {
        return ReactSharedInternals.H.useCacheRefresh();
      };
      exports.use = function(usable) {
        return ReactSharedInternals.H.use(usable);
      };
      exports.useActionState = function(action, initialState, permalink) {
        return ReactSharedInternals.H.useActionState(action, initialState, permalink);
      };
      exports.useCallback = function(callback, deps) {
        return ReactSharedInternals.H.useCallback(callback, deps);
      };
      exports.useContext = function(Context) {
        return ReactSharedInternals.H.useContext(Context);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(value, initialValue) {
        return ReactSharedInternals.H.useDeferredValue(value, initialValue);
      };
      exports.useEffect = function(create, deps) {
        return ReactSharedInternals.H.useEffect(create, deps);
      };
      exports.useEffectEvent = function(callback) {
        return ReactSharedInternals.H.useEffectEvent(callback);
      };
      exports.useId = function() {
        return ReactSharedInternals.H.useId();
      };
      exports.useImperativeHandle = function(ref, create, deps) {
        return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
      };
      exports.useInsertionEffect = function(create, deps) {
        return ReactSharedInternals.H.useInsertionEffect(create, deps);
      };
      exports.useLayoutEffect = function(create, deps) {
        return ReactSharedInternals.H.useLayoutEffect(create, deps);
      };
      exports.useMemo = function(create, deps) {
        return ReactSharedInternals.H.useMemo(create, deps);
      };
      exports.useOptimistic = function(passthrough, reducer) {
        return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
      };
      exports.useReducer = function(reducer, initialArg, init) {
        return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
      };
      exports.useRef = function(initialValue) {
        return ReactSharedInternals.H.useRef(initialValue);
      };
      exports.useState = function(initialState) {
        return ReactSharedInternals.H.useState(initialState);
      };
      exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
        return ReactSharedInternals.H.useSyncExternalStore(
          subscribe,
          getSnapshot,
          getServerSnapshot
        );
      };
      exports.useTransition = function() {
        return ReactSharedInternals.H.useTransition();
      };
      exports.version = "19.2.8";
    }
  });

  // node_modules/react/cjs/react.development.js
  var require_react_development = __commonJS({
    "node_modules/react/cjs/react.development.js"(exports, module) {
      "use strict";
      "production" !== process.env.NODE_ENV && (function() {
        function defineDeprecationWarning(methodName, info) {
          Object.defineProperty(Component.prototype, methodName, {
            get: function() {
              console.warn(
                "%s(...) is deprecated in plain JavaScript React classes. %s",
                info[0],
                info[1]
              );
            }
          });
        }
        function getIteratorFn(maybeIterable) {
          if (null === maybeIterable || "object" !== typeof maybeIterable)
            return null;
          maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
          return "function" === typeof maybeIterable ? maybeIterable : null;
        }
        function warnNoop(publicInstance, callerName) {
          publicInstance = (publicInstance = publicInstance.constructor) && (publicInstance.displayName || publicInstance.name) || "ReactClass";
          var warningKey = publicInstance + "." + callerName;
          didWarnStateUpdateForUnmountedComponent[warningKey] || (console.error(
            "Can't call %s on a component that is not yet mounted. This is a no-op, but it might indicate a bug in your application. Instead, assign to `this.state` directly or define a `state = {};` class property with the desired state in the %s component.",
            callerName,
            publicInstance
          ), didWarnStateUpdateForUnmountedComponent[warningKey] = true);
        }
        function Component(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        function ComponentDummy() {
        }
        function PureComponent(props, context, updater) {
          this.props = props;
          this.context = context;
          this.refs = emptyObject;
          this.updater = updater || ReactNoopUpdateQueue;
        }
        function noop() {
        }
        function testStringCoercion(value) {
          return "" + value;
        }
        function checkKeyStringCoercion(value) {
          try {
            testStringCoercion(value);
            var JSCompiler_inline_result = false;
          } catch (e) {
            JSCompiler_inline_result = true;
          }
          if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(
              JSCompiler_inline_result,
              "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
              JSCompiler_inline_result$jscomp$0
            );
            return testStringCoercion(value);
          }
        }
        function getComponentNameFromType(type) {
          if (null == type) return null;
          if ("function" === typeof type)
            return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
          if ("string" === typeof type) return type;
          switch (type) {
            case REACT_FRAGMENT_TYPE:
              return "Fragment";
            case REACT_PROFILER_TYPE:
              return "Profiler";
            case REACT_STRICT_MODE_TYPE:
              return "StrictMode";
            case REACT_SUSPENSE_TYPE:
              return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
              return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
              return "Activity";
          }
          if ("object" === typeof type)
            switch ("number" === typeof type.tag && console.error(
              "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
            ), type.$$typeof) {
              case REACT_PORTAL_TYPE:
                return "Portal";
              case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
              case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
              case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
              case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
              case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                  return getComponentNameFromType(type(innerType));
                } catch (x) {
                }
            }
          return null;
        }
        function getTaskName(type) {
          if (type === REACT_FRAGMENT_TYPE) return "<>";
          if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
            return "<...>";
          try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
          } catch (x) {
            return "<...>";
          }
        }
        function getOwner() {
          var dispatcher = ReactSharedInternals.A;
          return null === dispatcher ? null : dispatcher.getOwner();
        }
        function UnknownOwner() {
          return Error("react-stack-top-frame");
        }
        function hasValidKey(config) {
          if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return false;
          }
          return void 0 !== config.key;
        }
        function defineKeyPropWarningGetter(props, displayName) {
          function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
              "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
              displayName
            ));
          }
          warnAboutAccessingKey.isReactWarning = true;
          Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: true
          });
        }
        function elementRefGetterWithDeprecationWarning() {
          var componentName = getComponentNameFromType(this.type);
          didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
            "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
          ));
          componentName = this.props.ref;
          return void 0 !== componentName ? componentName : null;
        }
        function ReactElement(type, key, props, owner, debugStack, debugTask) {
          var refProp = props.ref;
          type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type,
            key,
            props,
            _owner: owner
          };
          null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: false,
            get: elementRefGetterWithDeprecationWarning
          }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
          type._store = {};
          Object.defineProperty(type._store, "validated", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: 0
          });
          Object.defineProperty(type, "_debugInfo", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: null
          });
          Object.defineProperty(type, "_debugStack", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: debugStack
          });
          Object.defineProperty(type, "_debugTask", {
            configurable: false,
            enumerable: false,
            writable: true,
            value: debugTask
          });
          Object.freeze && (Object.freeze(type.props), Object.freeze(type));
          return type;
        }
        function cloneAndReplaceKey(oldElement, newKey) {
          newKey = ReactElement(
            oldElement.type,
            newKey,
            oldElement.props,
            oldElement._owner,
            oldElement._debugStack,
            oldElement._debugTask
          );
          oldElement._store && (newKey._store.validated = oldElement._store.validated);
          return newKey;
        }
        function validateChildKeys(node) {
          isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
        }
        function isValidElement(object) {
          return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        function escape(key) {
          var escaperLookup = { "=": "=0", ":": "=2" };
          return "$" + key.replace(/[=:]/g, function(match) {
            return escaperLookup[match];
          });
        }
        function getElementKey(element, index) {
          return "object" === typeof element && null !== element && null != element.key ? (checkKeyStringCoercion(element.key), escape("" + element.key)) : index.toString(36);
        }
        function resolveThenable(thenable) {
          switch (thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenable.reason;
            default:
              switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
                function(fulfilledValue) {
                  "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
                },
                function(error) {
                  "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
                }
              )), thenable.status) {
                case "fulfilled":
                  return thenable.value;
                case "rejected":
                  throw thenable.reason;
              }
          }
          throw thenable;
        }
        function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
          var type = typeof children;
          if ("undefined" === type || "boolean" === type) children = null;
          var invokeCallback = false;
          if (null === children) invokeCallback = true;
          else
            switch (type) {
              case "bigint":
              case "string":
              case "number":
                invokeCallback = true;
                break;
              case "object":
                switch (children.$$typeof) {
                  case REACT_ELEMENT_TYPE:
                  case REACT_PORTAL_TYPE:
                    invokeCallback = true;
                    break;
                  case REACT_LAZY_TYPE:
                    return invokeCallback = children._init, mapIntoArray(
                      invokeCallback(children._payload),
                      array,
                      escapedPrefix,
                      nameSoFar,
                      callback
                    );
                }
            }
          if (invokeCallback) {
            invokeCallback = children;
            callback = callback(invokeCallback);
            var childKey = "" === nameSoFar ? "." + getElementKey(invokeCallback, 0) : nameSoFar;
            isArrayImpl(callback) ? (escapedPrefix = "", null != childKey && (escapedPrefix = childKey.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
              return c;
            })) : null != callback && (isValidElement(callback) && (null != callback.key && (invokeCallback && invokeCallback.key === callback.key || checkKeyStringCoercion(callback.key)), escapedPrefix = cloneAndReplaceKey(
              callback,
              escapedPrefix + (null == callback.key || invokeCallback && invokeCallback.key === callback.key ? "" : ("" + callback.key).replace(
                userProvidedKeyEscapeRegex,
                "$&/"
              ) + "/") + childKey
            ), "" !== nameSoFar && null != invokeCallback && isValidElement(invokeCallback) && null == invokeCallback.key && invokeCallback._store && !invokeCallback._store.validated && (escapedPrefix._store.validated = 2), callback = escapedPrefix), array.push(callback));
            return 1;
          }
          invokeCallback = 0;
          childKey = "" === nameSoFar ? "." : nameSoFar + ":";
          if (isArrayImpl(children))
            for (var i = 0; i < children.length; i++)
              nameSoFar = children[i], type = childKey + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
                nameSoFar,
                array,
                escapedPrefix,
                type,
                callback
              );
          else if (i = getIteratorFn(children), "function" === typeof i)
            for (i === children.entries && (didWarnAboutMaps || console.warn(
              "Using Maps as children is not supported. Use an array of keyed ReactElements instead."
            ), didWarnAboutMaps = true), children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
              nameSoFar = nameSoFar.value, type = childKey + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
                nameSoFar,
                array,
                escapedPrefix,
                type,
                callback
              );
          else if ("object" === type) {
            if ("function" === typeof children.then)
              return mapIntoArray(
                resolveThenable(children),
                array,
                escapedPrefix,
                nameSoFar,
                callback
              );
            array = String(children);
            throw Error(
              "Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
            );
          }
          return invokeCallback;
        }
        function mapChildren(children, func, context) {
          if (null == children) return children;
          var result = [], count = 0;
          mapIntoArray(children, result, "", "", function(child) {
            return func.call(context, child, count++);
          });
          return result;
        }
        function lazyInitializer(payload) {
          if (-1 === payload._status) {
            var ioInfo = payload._ioInfo;
            null != ioInfo && (ioInfo.start = ioInfo.end = performance.now());
            ioInfo = payload._result;
            var thenable = ioInfo();
            thenable.then(
              function(moduleObject) {
                if (0 === payload._status || -1 === payload._status) {
                  payload._status = 1;
                  payload._result = moduleObject;
                  var _ioInfo = payload._ioInfo;
                  null != _ioInfo && (_ioInfo.end = performance.now());
                  void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
                }
              },
              function(error) {
                if (0 === payload._status || -1 === payload._status) {
                  payload._status = 2;
                  payload._result = error;
                  var _ioInfo2 = payload._ioInfo;
                  null != _ioInfo2 && (_ioInfo2.end = performance.now());
                  void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
                }
              }
            );
            ioInfo = payload._ioInfo;
            if (null != ioInfo) {
              ioInfo.value = thenable;
              var displayName = thenable.displayName;
              "string" === typeof displayName && (ioInfo.name = displayName);
            }
            -1 === payload._status && (payload._status = 0, payload._result = thenable);
          }
          if (1 === payload._status)
            return ioInfo = payload._result, void 0 === ioInfo && console.error(
              "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))\n\nDid you accidentally put curly braces around the import?",
              ioInfo
            ), "default" in ioInfo || console.error(
              "lazy: Expected the result of a dynamic import() call. Instead received: %s\n\nYour code should look like: \n  const MyComponent = lazy(() => import('./MyComponent'))",
              ioInfo
            ), ioInfo.default;
          throw payload._result;
        }
        function resolveDispatcher() {
          var dispatcher = ReactSharedInternals.H;
          null === dispatcher && console.error(
            "Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."
          );
          return dispatcher;
        }
        function releaseAsyncTransition() {
          ReactSharedInternals.asyncTransitions--;
        }
        function enqueueTask(task) {
          if (null === enqueueTaskImpl)
            try {
              var requireString = ("require" + Math.random()).slice(0, 7);
              enqueueTaskImpl = (module && module[requireString]).call(
                module,
                "timers"
              ).setImmediate;
            } catch (_err) {
              enqueueTaskImpl = function(callback) {
                false === didWarnAboutMessageChannel && (didWarnAboutMessageChannel = true, "undefined" === typeof MessageChannel && console.error(
                  "This browser does not have a MessageChannel implementation, so enqueuing tasks via await act(async () => ...) will fail. Please file an issue at https://github.com/facebook/react/issues if you encounter this warning."
                ));
                var channel = new MessageChannel();
                channel.port1.onmessage = callback;
                channel.port2.postMessage(void 0);
              };
            }
          return enqueueTaskImpl(task);
        }
        function aggregateErrors(errors) {
          return 1 < errors.length && "function" === typeof AggregateError ? new AggregateError(errors) : errors[0];
        }
        function popActScope(prevActQueue, prevActScopeDepth) {
          prevActScopeDepth !== actScopeDepth - 1 && console.error(
            "You seem to have overlapping act() calls, this is not supported. Be sure to await previous act() calls before making a new one. "
          );
          actScopeDepth = prevActScopeDepth;
        }
        function recursivelyFlushAsyncActWork(returnValue, resolve, reject) {
          var queue = ReactSharedInternals.actQueue;
          if (null !== queue)
            if (0 !== queue.length)
              try {
                flushActQueue(queue);
                enqueueTask(function() {
                  return recursivelyFlushAsyncActWork(returnValue, resolve, reject);
                });
                return;
              } catch (error) {
                ReactSharedInternals.thrownErrors.push(error);
              }
            else ReactSharedInternals.actQueue = null;
          0 < ReactSharedInternals.thrownErrors.length ? (queue = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, reject(queue)) : resolve(returnValue);
        }
        function flushActQueue(queue) {
          if (!isFlushing) {
            isFlushing = true;
            var i = 0;
            try {
              for (; i < queue.length; i++) {
                var callback = queue[i];
                do {
                  ReactSharedInternals.didUsePromise = false;
                  var continuation = callback(false);
                  if (null !== continuation) {
                    if (ReactSharedInternals.didUsePromise) {
                      queue[i] = callback;
                      queue.splice(0, i);
                      return;
                    }
                    callback = continuation;
                  } else break;
                } while (1);
              }
              queue.length = 0;
            } catch (error) {
              queue.splice(0, i + 1), ReactSharedInternals.thrownErrors.push(error);
            } finally {
              isFlushing = false;
            }
          }
        }
        "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStart(Error());
        var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator, didWarnStateUpdateForUnmountedComponent = {}, ReactNoopUpdateQueue = {
          isMounted: function() {
            return false;
          },
          enqueueForceUpdate: function(publicInstance) {
            warnNoop(publicInstance, "forceUpdate");
          },
          enqueueReplaceState: function(publicInstance) {
            warnNoop(publicInstance, "replaceState");
          },
          enqueueSetState: function(publicInstance) {
            warnNoop(publicInstance, "setState");
          }
        }, assign = Object.assign, emptyObject = {};
        Object.freeze(emptyObject);
        Component.prototype.isReactComponent = {};
        Component.prototype.setState = function(partialState, callback) {
          if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
            throw Error(
              "takes an object of state variables to update or a function which returns an object of state variables."
            );
          this.updater.enqueueSetState(this, partialState, callback, "setState");
        };
        Component.prototype.forceUpdate = function(callback) {
          this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
        };
        var deprecatedAPIs = {
          isMounted: [
            "isMounted",
            "Instead, make sure to clean up subscriptions and pending requests in componentWillUnmount to prevent memory leaks."
          ],
          replaceState: [
            "replaceState",
            "Refactor your code to use setState instead (see https://github.com/facebook/react/issues/3236)."
          ]
        };
        for (fnName in deprecatedAPIs)
          deprecatedAPIs.hasOwnProperty(fnName) && defineDeprecationWarning(fnName, deprecatedAPIs[fnName]);
        ComponentDummy.prototype = Component.prototype;
        deprecatedAPIs = PureComponent.prototype = new ComponentDummy();
        deprecatedAPIs.constructor = PureComponent;
        assign(deprecatedAPIs, Component.prototype);
        deprecatedAPIs.isPureReactComponent = true;
        var isArrayImpl = Array.isArray, REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference"), ReactSharedInternals = {
          H: null,
          A: null,
          T: null,
          S: null,
          actQueue: null,
          asyncTransitions: 0,
          isBatchingLegacy: false,
          didScheduleLegacyUpdate: false,
          didUsePromise: false,
          thrownErrors: [],
          getCurrentStack: null,
          recentlyCreatedOwnerStacks: 0
        }, hasOwnProperty = Object.prototype.hasOwnProperty, createTask = console.createTask ? console.createTask : function() {
          return null;
        };
        deprecatedAPIs = {
          react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
          }
        };
        var specialPropKeyWarningShown, didWarnAboutOldJSXRuntime;
        var didWarnAboutElementRef = {};
        var unknownOwnerDebugStack = deprecatedAPIs.react_stack_bottom_frame.bind(
          deprecatedAPIs,
          UnknownOwner
        )();
        var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
        var didWarnAboutMaps = false, userProvidedKeyEscapeRegex = /\/+/g, reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
          if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
            var event = new window.ErrorEvent("error", {
              bubbles: true,
              cancelable: true,
              message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
              error
            });
            if (!window.dispatchEvent(event)) return;
          } else if ("object" === typeof process && "function" === typeof process.emit) {
            process.emit("uncaughtException", error);
            return;
          }
          console.error(error);
        }, didWarnAboutMessageChannel = false, enqueueTaskImpl = null, actScopeDepth = 0, didWarnNoAwaitAct = false, isFlushing = false, queueSeveralMicrotasks = "function" === typeof queueMicrotask ? function(callback) {
          queueMicrotask(function() {
            return queueMicrotask(callback);
          });
        } : enqueueTask;
        deprecatedAPIs = Object.freeze({
          __proto__: null,
          c: function(size) {
            return resolveDispatcher().useMemoCache(size);
          }
        });
        var fnName = {
          map: mapChildren,
          forEach: function(children, forEachFunc, forEachContext) {
            mapChildren(
              children,
              function() {
                forEachFunc.apply(this, arguments);
              },
              forEachContext
            );
          },
          count: function(children) {
            var n = 0;
            mapChildren(children, function() {
              n++;
            });
            return n;
          },
          toArray: function(children) {
            return mapChildren(children, function(child) {
              return child;
            }) || [];
          },
          only: function(children) {
            if (!isValidElement(children))
              throw Error(
                "React.Children.only expected to receive a single React element child."
              );
            return children;
          }
        };
        exports.Activity = REACT_ACTIVITY_TYPE;
        exports.Children = fnName;
        exports.Component = Component;
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.Profiler = REACT_PROFILER_TYPE;
        exports.PureComponent = PureComponent;
        exports.StrictMode = REACT_STRICT_MODE_TYPE;
        exports.Suspense = REACT_SUSPENSE_TYPE;
        exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
        exports.__COMPILER_RUNTIME = deprecatedAPIs;
        exports.act = function(callback) {
          var prevActQueue = ReactSharedInternals.actQueue, prevActScopeDepth = actScopeDepth;
          actScopeDepth++;
          var queue = ReactSharedInternals.actQueue = null !== prevActQueue ? prevActQueue : [], didAwaitActCall = false;
          try {
            var result = callback();
          } catch (error) {
            ReactSharedInternals.thrownErrors.push(error);
          }
          if (0 < ReactSharedInternals.thrownErrors.length)
            throw popActScope(prevActQueue, prevActScopeDepth), callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
          if (null !== result && "object" === typeof result && "function" === typeof result.then) {
            var thenable = result;
            queueSeveralMicrotasks(function() {
              didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
                "You called act(async () => ...) without await. This could lead to unexpected testing behaviour, interleaving multiple act calls and mixing their scopes. You should - await act(async () => ...);"
              ));
            });
            return {
              then: function(resolve, reject) {
                didAwaitActCall = true;
                thenable.then(
                  function(returnValue) {
                    popActScope(prevActQueue, prevActScopeDepth);
                    if (0 === prevActScopeDepth) {
                      try {
                        flushActQueue(queue), enqueueTask(function() {
                          return recursivelyFlushAsyncActWork(
                            returnValue,
                            resolve,
                            reject
                          );
                        });
                      } catch (error$0) {
                        ReactSharedInternals.thrownErrors.push(error$0);
                      }
                      if (0 < ReactSharedInternals.thrownErrors.length) {
                        var _thrownError = aggregateErrors(
                          ReactSharedInternals.thrownErrors
                        );
                        ReactSharedInternals.thrownErrors.length = 0;
                        reject(_thrownError);
                      }
                    } else resolve(returnValue);
                  },
                  function(error) {
                    popActScope(prevActQueue, prevActScopeDepth);
                    0 < ReactSharedInternals.thrownErrors.length ? (error = aggregateErrors(
                      ReactSharedInternals.thrownErrors
                    ), ReactSharedInternals.thrownErrors.length = 0, reject(error)) : reject(error);
                  }
                );
              }
            };
          }
          var returnValue$jscomp$0 = result;
          popActScope(prevActQueue, prevActScopeDepth);
          0 === prevActScopeDepth && (flushActQueue(queue), 0 !== queue.length && queueSeveralMicrotasks(function() {
            didAwaitActCall || didWarnNoAwaitAct || (didWarnNoAwaitAct = true, console.error(
              "A component suspended inside an `act` scope, but the `act` call was not awaited. When testing React components that depend on asynchronous data, you must await the result:\n\nawait act(() => ...)"
            ));
          }), ReactSharedInternals.actQueue = null);
          if (0 < ReactSharedInternals.thrownErrors.length)
            throw callback = aggregateErrors(ReactSharedInternals.thrownErrors), ReactSharedInternals.thrownErrors.length = 0, callback;
          return {
            then: function(resolve, reject) {
              didAwaitActCall = true;
              0 === prevActScopeDepth ? (ReactSharedInternals.actQueue = queue, enqueueTask(function() {
                return recursivelyFlushAsyncActWork(
                  returnValue$jscomp$0,
                  resolve,
                  reject
                );
              })) : resolve(returnValue$jscomp$0);
            }
          };
        };
        exports.cache = function(fn) {
          return function() {
            return fn.apply(null, arguments);
          };
        };
        exports.cacheSignal = function() {
          return null;
        };
        exports.captureOwnerStack = function() {
          var getCurrentStack = ReactSharedInternals.getCurrentStack;
          return null === getCurrentStack ? null : getCurrentStack();
        };
        exports.cloneElement = function(element, config, children) {
          if (null === element || void 0 === element)
            throw Error(
              "The argument must be a React element, but you passed " + element + "."
            );
          var props = assign({}, element.props), key = element.key, owner = element._owner;
          if (null != config) {
            var JSCompiler_inline_result;
            a: {
              if (hasOwnProperty.call(config, "ref") && (JSCompiler_inline_result = Object.getOwnPropertyDescriptor(
                config,
                "ref"
              ).get) && JSCompiler_inline_result.isReactWarning) {
                JSCompiler_inline_result = false;
                break a;
              }
              JSCompiler_inline_result = void 0 !== config.ref;
            }
            JSCompiler_inline_result && (owner = getOwner());
            hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key);
            for (propName in config)
              !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
          }
          var propName = arguments.length - 2;
          if (1 === propName) props.children = children;
          else if (1 < propName) {
            JSCompiler_inline_result = Array(propName);
            for (var i = 0; i < propName; i++)
              JSCompiler_inline_result[i] = arguments[i + 2];
            props.children = JSCompiler_inline_result;
          }
          props = ReactElement(
            element.type,
            key,
            props,
            owner,
            element._debugStack,
            element._debugTask
          );
          for (key = 2; key < arguments.length; key++)
            validateChildKeys(arguments[key]);
          return props;
        };
        exports.createContext = function(defaultValue) {
          defaultValue = {
            $$typeof: REACT_CONTEXT_TYPE,
            _currentValue: defaultValue,
            _currentValue2: defaultValue,
            _threadCount: 0,
            Provider: null,
            Consumer: null
          };
          defaultValue.Provider = defaultValue;
          defaultValue.Consumer = {
            $$typeof: REACT_CONSUMER_TYPE,
            _context: defaultValue
          };
          defaultValue._currentRenderer = null;
          defaultValue._currentRenderer2 = null;
          return defaultValue;
        };
        exports.createElement = function(type, config, children) {
          for (var i = 2; i < arguments.length; i++)
            validateChildKeys(arguments[i]);
          i = {};
          var key = null;
          if (null != config)
            for (propName in didWarnAboutOldJSXRuntime || !("__self" in config) || "key" in config || (didWarnAboutOldJSXRuntime = true, console.warn(
              "Your app (or one of its dependencies) is using an outdated JSX transform. Update to the modern JSX transform for faster performance: https://react.dev/link/new-jsx-transform"
            )), hasValidKey(config) && (checkKeyStringCoercion(config.key), key = "" + config.key), config)
              hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (i[propName] = config[propName]);
          var childrenLength = arguments.length - 2;
          if (1 === childrenLength) i.children = children;
          else if (1 < childrenLength) {
            for (var childArray = Array(childrenLength), _i = 0; _i < childrenLength; _i++)
              childArray[_i] = arguments[_i + 2];
            Object.freeze && Object.freeze(childArray);
            i.children = childArray;
          }
          if (type && type.defaultProps)
            for (propName in childrenLength = type.defaultProps, childrenLength)
              void 0 === i[propName] && (i[propName] = childrenLength[propName]);
          key && defineKeyPropWarningGetter(
            i,
            "function" === typeof type ? type.displayName || type.name || "Unknown" : type
          );
          var propName = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
          return ReactElement(
            type,
            key,
            i,
            getOwner(),
            propName ? Error("react-stack-top-frame") : unknownOwnerDebugStack,
            propName ? createTask(getTaskName(type)) : unknownOwnerDebugTask
          );
        };
        exports.createRef = function() {
          var refObject = { current: null };
          Object.seal(refObject);
          return refObject;
        };
        exports.forwardRef = function(render) {
          null != render && render.$$typeof === REACT_MEMO_TYPE ? console.error(
            "forwardRef requires a render function but received a `memo` component. Instead of forwardRef(memo(...)), use memo(forwardRef(...))."
          ) : "function" !== typeof render ? console.error(
            "forwardRef requires a render function but was given %s.",
            null === render ? "null" : typeof render
          ) : 0 !== render.length && 2 !== render.length && console.error(
            "forwardRef render functions accept exactly two parameters: props and ref. %s",
            1 === render.length ? "Did you forget to use the ref parameter?" : "Any additional parameter will be undefined."
          );
          null != render && null != render.defaultProps && console.error(
            "forwardRef render functions do not support defaultProps. Did you accidentally pass a React component?"
          );
          var elementType = { $$typeof: REACT_FORWARD_REF_TYPE, render }, ownName;
          Object.defineProperty(elementType, "displayName", {
            enumerable: false,
            configurable: true,
            get: function() {
              return ownName;
            },
            set: function(name) {
              ownName = name;
              render.name || render.displayName || (Object.defineProperty(render, "name", { value: name }), render.displayName = name);
            }
          });
          return elementType;
        };
        exports.isValidElement = isValidElement;
        exports.lazy = function(ctor) {
          ctor = { _status: -1, _result: ctor };
          var lazyType = {
            $$typeof: REACT_LAZY_TYPE,
            _payload: ctor,
            _init: lazyInitializer
          }, ioInfo = {
            name: "lazy",
            start: -1,
            end: -1,
            value: null,
            owner: null,
            debugStack: Error("react-stack-top-frame"),
            debugTask: console.createTask ? console.createTask("lazy()") : null
          };
          ctor._ioInfo = ioInfo;
          lazyType._debugInfo = [{ awaited: ioInfo }];
          return lazyType;
        };
        exports.memo = function(type, compare) {
          null == type && console.error(
            "memo: The first argument must be a component. Instead received: %s",
            null === type ? "null" : typeof type
          );
          compare = {
            $$typeof: REACT_MEMO_TYPE,
            type,
            compare: void 0 === compare ? null : compare
          };
          var ownName;
          Object.defineProperty(compare, "displayName", {
            enumerable: false,
            configurable: true,
            get: function() {
              return ownName;
            },
            set: function(name) {
              ownName = name;
              type.name || type.displayName || (Object.defineProperty(type, "name", { value: name }), type.displayName = name);
            }
          });
          return compare;
        };
        exports.startTransition = function(scope) {
          var prevTransition = ReactSharedInternals.T, currentTransition = {};
          currentTransition._updatedFibers = /* @__PURE__ */ new Set();
          ReactSharedInternals.T = currentTransition;
          try {
            var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
            null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
            "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && (ReactSharedInternals.asyncTransitions++, returnValue.then(releaseAsyncTransition, releaseAsyncTransition), returnValue.then(noop, reportGlobalError));
          } catch (error) {
            reportGlobalError(error);
          } finally {
            null === prevTransition && currentTransition._updatedFibers && (scope = currentTransition._updatedFibers.size, currentTransition._updatedFibers.clear(), 10 < scope && console.warn(
              "Detected a large number of updates inside startTransition. If this is due to a subscription please re-write it to use React provided hooks. Otherwise concurrent mode guarantees are off the table."
            )), null !== prevTransition && null !== currentTransition.types && (null !== prevTransition.types && prevTransition.types !== currentTransition.types && console.error(
              "We expected inner Transitions to have transferred the outer types set and that you cannot add to the outer Transition while inside the inner.This is a bug in React."
            ), prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
          }
        };
        exports.unstable_useCacheRefresh = function() {
          return resolveDispatcher().useCacheRefresh();
        };
        exports.use = function(usable) {
          return resolveDispatcher().use(usable);
        };
        exports.useActionState = function(action, initialState, permalink) {
          return resolveDispatcher().useActionState(
            action,
            initialState,
            permalink
          );
        };
        exports.useCallback = function(callback, deps) {
          return resolveDispatcher().useCallback(callback, deps);
        };
        exports.useContext = function(Context) {
          var dispatcher = resolveDispatcher();
          Context.$$typeof === REACT_CONSUMER_TYPE && console.error(
            "Calling useContext(Context.Consumer) is not supported and will cause bugs. Did you mean to call useContext(Context) instead?"
          );
          return dispatcher.useContext(Context);
        };
        exports.useDebugValue = function(value, formatterFn) {
          return resolveDispatcher().useDebugValue(value, formatterFn);
        };
        exports.useDeferredValue = function(value, initialValue) {
          return resolveDispatcher().useDeferredValue(value, initialValue);
        };
        exports.useEffect = function(create, deps) {
          null == create && console.warn(
            "React Hook useEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          return resolveDispatcher().useEffect(create, deps);
        };
        exports.useEffectEvent = function(callback) {
          return resolveDispatcher().useEffectEvent(callback);
        };
        exports.useId = function() {
          return resolveDispatcher().useId();
        };
        exports.useImperativeHandle = function(ref, create, deps) {
          return resolveDispatcher().useImperativeHandle(ref, create, deps);
        };
        exports.useInsertionEffect = function(create, deps) {
          null == create && console.warn(
            "React Hook useInsertionEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          return resolveDispatcher().useInsertionEffect(create, deps);
        };
        exports.useLayoutEffect = function(create, deps) {
          null == create && console.warn(
            "React Hook useLayoutEffect requires an effect callback. Did you forget to pass a callback to the hook?"
          );
          return resolveDispatcher().useLayoutEffect(create, deps);
        };
        exports.useMemo = function(create, deps) {
          return resolveDispatcher().useMemo(create, deps);
        };
        exports.useOptimistic = function(passthrough, reducer) {
          return resolveDispatcher().useOptimistic(passthrough, reducer);
        };
        exports.useReducer = function(reducer, initialArg, init) {
          return resolveDispatcher().useReducer(reducer, initialArg, init);
        };
        exports.useRef = function(initialValue) {
          return resolveDispatcher().useRef(initialValue);
        };
        exports.useState = function(initialState) {
          return resolveDispatcher().useState(initialState);
        };
        exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
          return resolveDispatcher().useSyncExternalStore(
            subscribe,
            getSnapshot,
            getServerSnapshot
          );
        };
        exports.useTransition = function() {
          return resolveDispatcher().useTransition();
        };
        exports.version = "19.2.8";
        "undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop && __REACT_DEVTOOLS_GLOBAL_HOOK__.registerInternalModuleStop(Error());
      })();
    }
  });

  // node_modules/react/index.js
  var require_react = __commonJS({
    "node_modules/react/index.js"(exports, module) {
      "use strict";
      if (process.env.NODE_ENV === "production") {
        module.exports = require_react_production();
      } else {
        module.exports = require_react_development();
      }
    }
  });

  // src/react/index.ts
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default,
    useNepaliInput: () => useNepaliInput
  });
  var import_react = __toESM(require_react());

  // src/constants/devanagari.ts
  var INDEPENDENT_VOWELS = {
    a: "\u0905",
    aa: "\u0906",
    A: "\u0906",
    i: "\u0907",
    ee: "\u0908",
    ii: "\u0908",
    I: "\u0908",
    u: "\u0909",
    oo: "\u090A",
    uu: "\u090A",
    U: "\u090A",
    e: "\u090F",
    ai: "\u0910",
    o: "\u0913",
    au: "\u0914",
    ri: "\u090B"
  };
  var VOWEL_SIGNS = {
    a: "",
    aa: "\u093E",
    A: "\u093E",
    i: "\u093F",
    ee: "\u0940",
    ii: "\u0940",
    I: "\u0940",
    u: "\u0941",
    oo: "\u0942",
    uu: "\u0942",
    U: "\u0942",
    e: "\u0947",
    ai: "\u0948",
    o: "\u094B",
    au: "\u094C",
    ri: "\u0943"
  };
  var CONSONANTS = {
    ksh: "\u0915\u094D\u0937",
    x: "\u0915\u094D\u0937",
    gy: "\u091C\u094D\u091E",
    jn: "\u091C\u094D\u091E",
    tr: "\u0924\u094D\u0930",
    chh: "\u091B",
    Chh: "\u091B",
    kh: "\u0916",
    gh: "\u0918",
    ch: "\u091A",
    Ch: "\u091B",
    jh: "\u091D",
    th: "\u0925",
    dh: "\u0927",
    Th: "\u0920",
    Dh: "\u0922",
    ph: "\u092B",
    f: "\u092B",
    bh: "\u092D",
    sh: "\u0936",
    Sh: "\u0937",
    NG: "\u0919",
    ng: "\u0919",
    ny: "\u091E",
    k: "\u0915",
    q: "\u0915",
    g: "\u0917",
    c: "\u091A",
    j: "\u091C",
    z: "\u091C",
    T: "\u091F",
    D: "\u0921",
    N: "\u0923",
    t: "\u0924",
    d: "\u0926",
    n: "\u0928",
    p: "\u092A",
    b: "\u092C",
    m: "\u092E",
    y: "\u092F",
    r: "\u0930",
    l: "\u0932",
    v: "\u0935",
    w: "\u0935",
    s: "\u0938",
    h: "\u0939"
  };
  var DEFAULT_SPECIAL_WORDS = {
    // ── GREETINGS & BASICS ──
    namaste: "\u0928\u092E\u0938\u094D\u0924\u0947",
    namaskar: "\u0928\u092E\u0938\u094D\u0915\u093E\u0930",
    namaskaara: "\u0928\u092E\u0938\u094D\u0915\u093E\u0930",
    dhanyabad: "\u0927\u0928\u094D\u092F\u0935\u093E\u0926",
    dhanyabaad: "\u0927\u0928\u094D\u092F\u0935\u093E\u0926",
    dhanyawaad: "\u0927\u0928\u094D\u092F\u0935\u093E\u0926",
    swagatam: "\u0938\u094D\u0935\u093E\u0917\u0924\u092E\u094D",
    subhakamana: "\u0936\u0941\u092D\u0915\u093E\u092E\u0928\u093E",
    subhakamanaye: "\u0936\u0941\u092D\u0915\u093E\u092E\u0928\u093E",
    badhai: "\u092C\u0927\u093E\u0908",
    badai: "\u092C\u0927\u093E\u0908",
    subha: "\u0936\u0941\u092D",
    sital: "\u0936\u0940\u0924\u0932",
    hajur: "\u0939\u091C\u0941\u0930",
    hjur: "\u0939\u091C\u0941\u0930",
    hello: "\u0939\u0947\u0932\u094B",
    hallo: "\u0939\u0947\u0932\u094B",
    hi: "\u0939\u093E\u0908",
    bye: "\u092C\u093E\u0907",
    // ── INFORMAL CHAT (NEPANGLISH) ──
    k: "\u0915\u0947",
    ke: "\u0915\u0947",
    xa: "\u091B",
    xau: "\u091B\u094C",
    xaina: "\u091B\u0948\u0928",
    xain: "\u091B\u0948\u0928",
    cha: "\u091B",
    chha: "\u091B",
    chhaina: "\u091B\u0948\u0928",
    chaina: "\u091B\u0948\u0928",
    xan: "\u091B\u0928\u094D",
    chan: "\u091B\u0928\u094D",
    chhan: "\u091B\u0928\u094D",
    hunxa: "\u0939\u0941\u0928\u094D\u091B",
    huncha: "\u0939\u0941\u0928\u094D\u091B",
    hunna: "\u0939\u0941\u0928\u094D\u0928",
    hundaina: "\u0939\u0941\u0901\u0926\u0948\u0928",
    garxa: "\u0917\u0930\u094D\u091B",
    garcha: "\u0917\u0930\u094D\u091B",
    gardaina: "\u0917\u0930\u094D\u0926\u0948\u0928",
    garxu: "\u0917\u0930\u094D\u091B\u0941",
    garchu: "\u0917\u0930\u094D\u091B\u0941",
    aauxa: "\u0906\u0909\u0901\u091B",
    aaucha: "\u0906\u0909\u0901\u091B",
    aaudaina: "\u0906\u0909\u0901\u0926\u0948\u0928",
    janxa: "\u091C\u093E\u0928\u094D\u091B",
    jancha: "\u091C\u093E\u0928\u094D\u091B",
    jadaina: "\u091C\u093E\u0901\u0926\u0948\u0928",
    khanxa: "\u0916\u093E\u0928\u094D\u091B",
    khancha: "\u0916\u093E\u0928\u094D\u091B",
    khandaina: "\u0916\u093E\u0901\u0926\u0948\u0928",
    bhanxa: "\u092D\u0928\u094D\u091B",
    bhancha: "\u092D\u0928\u094D\u091B",
    sunxa: "\u0938\u0941\u0928\u094D\u091B",
    suncha: "\u0938\u0941\u0928\u094D\u091B",
    sakxa: "\u0938\u0915\u094D\u091B",
    sakcha: "\u0938\u0915\u094D\u091B",
    thik: "\u0920\u0940\u0915",
    Thik: "\u0920\u0940\u0915",
    thikai: "\u0920\u0940\u0915\u0948",
    haalkhabar: "\u0939\u093E\u0932\u0916\u092C\u0930",
    halkhabar: "\u0939\u093E\u0932\u0916\u092C\u0930",
    khabar: "\u0916\u092C\u0930",
    khabr: "\u0916\u092C\u0930",
    thaha: "\u0925\u093E\u0939\u093E",
    tha: "\u0925\u093E\u0939\u093E",
    thaxaina: "\u0925\u093E\u0939\u093E \u091B\u0948\u0928",
    malai: "\u092E\u0932\u093E\u0908",
    mlai: "\u092E\u0932\u093E\u0908",
    tapai: "\u0924\u092A\u093E\u0908\u0902",
    tapaai: "\u0924\u092A\u093E\u0908\u0902",
    tapailai: "\u0924\u092A\u093E\u0908\u0902\u0932\u093E\u0908",
    timi: "\u0924\u093F\u092E\u0940",
    timilai: "\u0924\u093F\u092E\u0940\u0932\u093E\u0908",
    timro: "\u0924\u093F\u092E\u094D\u0930\u094B",
    ma: "\u092E",
    mero: "\u092E\u0947\u0930\u094B",
    hamro: "\u0939\u093E\u092E\u094D\u0930\u094B",
    hami: "\u0939\u093E\u092E\u0940",
    kasto: "\u0915\u0938\u094D\u0924\u094B",
    kasta: "\u0915\u0938\u094D\u0924\u093E",
    kasti: "\u0915\u0938\u094D\u0924\u0940",
    yesto: "\u092F\u0938\u094D\u0924\u094B",
    testo: "\u0924\u094D\u092F\u0938\u094D\u0924\u094B",
    tyesto: "\u0924\u094D\u092F\u0938\u094D\u0924\u094B",
    kina: "\u0915\u093F\u0928",
    kin: "\u0915\u093F\u0928",
    kinaki: "\u0915\u093F\u0928\u0915\u093F",
    ahile: "\u0905\u0939\u093F\u0932\u0947",
    aile: "\u0905\u0939\u093F\u0932\u0947",
    pachi: "\u092A\u091B\u093F",
    paxi: "\u092A\u091B\u093F",
    aba: "\u0905\u092C",
    ab: "\u0905\u092C",
    ani: "\u0905\u0928\u093F",
    pani: "\u092A\u0928\u093F",
    pni: "\u092A\u0928\u093F",
    ni: "\u0928\u093F",
    na: "\u0928",
    la: "\u0932",
    po: "\u092A\u094B",
    ta: "\u0924",
    nai: "\u0928\u0948",
    chai: "\u091A\u093E\u0939\u093F\u0901",
    huss: "\u0939\u0938\u094D",
    hus: "\u0939\u0938\u094D",
    lau: "\u0932\u094C",
    lu: "\u0932\u0941",
    ho: "\u0939\u094B",
    haina: "\u0939\u0948\u0928",
    hoina: "\u0939\u094B\u0907\u0928",
    ra: "\u0930",
    tara: "\u0924\u0930",
    sabai: "\u0938\u092C\u0948",
    sbei: "\u0938\u092C\u0948",
    dherai: "\u0927\u0947\u0930\u0948",
    ali: "\u0905\u0932\u093F",
    alikati: "\u0905\u0932\u093F\u0915\u0924\u093F",
    ekdam: "\u090F\u0915\u0926\u092E",
    ekdum: "\u090F\u0915\u0926\u092E",
    sathi: "\u0938\u093E\u0925\u0940",
    saathi: "\u0938\u093E\u0925\u0940",
    sangai: "\u0938\u0901\u0917\u0948",
    bhai: "\u092D\u093E\u0908",
    dai: "\u0926\u093E\u0908",
    didi: "\u0926\u093F\u0926\u0940",
    bahini: "\u092C\u0939\u093F\u0928\u0940",
    baba: "\u092C\u093E\u092C\u093E",
    buwa: "\u092C\u0941\u0935\u093E",
    aama: "\u0906\u092E\u093E",
    mom: "\u092E\u092E\u0940",
    ghar: "\u0918\u0930",
    ghara: "\u0918\u0930",
    maile: "\u092E\u0948\u0932\u0947",
    usle: "\u0909\u0938\u0932\u0947",
    unle: "\u0909\u0928\u0932\u0947",
    jasle: "\u091C\u0938\u0932\u0947",
    kasle: "\u0915\u0938\u0932\u0947",
    kaha: "\u0915\u0939\u093E\u0901",
    kahan: "\u0915\u0939\u093E\u0901",
    kahile: "\u0915\u0939\u093F\u0932\u0947",
    kasari: "\u0915\u0938\u0930\u0940",
    // ── DISTRICTS OF NEPAL (77) & PLACES ──
    nepal: "\u0928\u0947\u092A\u093E\u0932",
    nepali: "\u0928\u0947\u092A\u093E\u0932\u0940",
    achham: "\u0905\u091B\u093E\u092E",
    arghakhanchi: "\u0905\u0930\u094D\u0918\u093E\u0916\u093E\u0901\u091A\u0940",
    baglung: "\u092C\u093E\u0917\u0932\u0941\u0919",
    baitadi: "\u092C\u0948\u0924\u0921\u0940",
    bajhang: "\u092C\u091D\u093E\u0919",
    bajura: "\u092C\u093E\u091C\u0941\u0930\u093E",
    banke: "\u092C\u093E\u0901\u0915\u0947",
    bara: "\u092C\u093E\u0930\u093E",
    bardiya: "\u092C\u0930\u094D\u0926\u093F\u092F\u093E",
    bhaktapur: "\u092D\u0915\u094D\u0924\u092A\u0941\u0930",
    bhojpur: "\u092D\u094B\u091C\u092A\u0941\u0930",
    chitwan: "\u091A\u093F\u0924\u0935\u0928",
    dadeldhura: "\u0921\u0921\u0947\u0932\u0927\u0941\u0930\u093E",
    dailekh: "\u0926\u0948\u0932\u0947\u0916",
    dang: "\u0926\u093E\u0919",
    darchula: "\u0926\u093E\u0930\u094D\u091A\u0941\u0932\u093E",
    dhading: "\u0927\u093E\u0926\u093F\u0919",
    dhankuta: "\u0927\u0928\u0915\u0941\u091F\u093E",
    dhanusha: "\u0927\u0928\u0941\u0937\u093E",
    dolakha: "\u0926\u094B\u0932\u0916\u093E",
    dolpa: "\u0921\u094B\u0932\u094D\u092A\u093E",
    doti: "\u0921\u094B\u091F\u0940",
    gorkha: "\u0917\u094B\u0930\u0916\u093E",
    gulmi: "\u0917\u0941\u0932\u094D\u092E\u0940",
    humla: "\u0939\u0941\u092E\u094D\u0932\u093E",
    ilam: "\u0907\u0932\u093E\u092E",
    jajarkot: "\u091C\u093E\u091C\u0930\u0915\u094B\u091F",
    jhapa: "\u091D\u093E\u092A\u093E",
    jumla: "\u091C\u0941\u092E\u094D\u0932\u093E",
    kailali: "\u0915\u0948\u0932\u093E\u0932\u0940",
    kalikot: "\u0915\u093E\u0932\u093F\u0915\u094B\u091F",
    kanchanpur: "\u0915\u091E\u094D\u091A\u0928\u092A\u0941\u0930",
    kapilvastu: "\u0915\u092A\u093F\u0932\u0935\u0938\u094D\u0924\u0941",
    kaski: "\u0915\u093E\u0938\u094D\u0915\u0940",
    kathmandu: "\u0915\u093E\u0920\u092E\u093E\u0921\u094C\u0902",
    ktm: "\u0915\u093E\u0920\u092E\u093E\u0921\u094C\u0902",
    kathmanDu: "\u0915\u093E\u0920\u092E\u093E\u0923\u094D\u0921\u0942",
    kavre: "\u0915\u093E\u092D\u094D\u0930\u0947",
    kavrepalanchok: "\u0915\u093E\u092D\u094D\u0930\u0947\u092A\u0932\u093E\u091E\u094D\u091A\u094B\u0915",
    khotang: "\u0916\u094B\u091F\u093E\u0919",
    lalitpur: "\u0932\u0932\u093F\u0924\u092A\u0941\u0930",
    lamjung: "\u0932\u092E\u091C\u0941\u0919",
    mahottari: "\u092E\u0939\u094B\u0924\u094D\u0924\u0930\u0940",
    makwanpur: "\u092E\u0915\u0935\u093E\u0928\u092A\u0941\u0930",
    manang: "\u092E\u0928\u093E\u0919",
    morang: "\u092E\u094B\u0930\u0919",
    mugu: "\u092E\u0941\u0917\u0941",
    mustang: "\u092E\u0941\u0938\u094D\u0924\u093E\u0919",
    myagdi: "\u092E\u094D\u092F\u093E\u0917\u094D\u0926\u0940",
    nawalparasi: "\u0928\u0935\u0932\u092A\u0930\u093E\u0938\u0940",
    nawalpur: "\u0928\u0935\u0932\u092A\u0941\u0930",
    parasi: "\u092A\u0930\u093E\u0938\u0940",
    nuwakot: "\u0928\u0941\u0935\u093E\u0915\u094B\u091F",
    okhaldhunga: "\u0913\u0916\u0932\u0922\u0941\u0902\u0917\u093E",
    palpa: "\u092A\u093E\u0932\u094D\u092A\u093E",
    panchthar: "\u092A\u093E\u0901\u091A\u0925\u0930",
    parbat: "\u092A\u0930\u094D\u0935\u0924",
    parsa: "\u092A\u0930\u094D\u0938\u093E",
    pyuthan: "\u092A\u094D\u092F\u0941\u0920\u093E\u0928",
    ramechhap: "\u0930\u093E\u092E\u0947\u091B\u093E\u092A",
    rasuwa: "\u0930\u0938\u0941\u0935\u093E",
    rautahat: "\u0930\u094C\u0924\u0939\u091F",
    rolpa: "\u0930\u094B\u0932\u094D\u092A\u093E",
    rukum: "\u0930\u0941\u0915\u0941\u092E",
    rupandehi: "\u0930\u0941\u092A\u0928\u094D\u0926\u0947\u0939\u0940",
    salyan: "\u0938\u0932\u094D\u092F\u093E\u0928",
    sankhuwasabha: "\u0938\u0902\u0916\u0941\u0935\u093E\u0938\u092D\u093E",
    saptari: "\u0938\u092A\u094D\u0924\u0930\u0940",
    sarlahi: "\u0938\u0930\u094D\u0932\u093E\u0939\u0940",
    sindhuli: "\u0938\u093F\u0928\u094D\u0927\u0941\u0932\u0940",
    sindhupalchok: "\u0938\u093F\u0928\u094D\u0927\u0941\u092A\u093E\u0932\u094D\u091A\u094B\u0915",
    siraha: "\u0938\u093F\u0930\u093E\u0939\u093E",
    solukhumbu: "\u0938\u094B\u0932\u0941\u0916\u0941\u092E\u094D\u092C\u0941",
    solu: "\u0938\u094B\u0932\u0941",
    sunsari: "\u0938\u0941\u0928\u0938\u0930\u0940",
    surkhet: "\u0938\u0941\u0930\u094D\u0916\u0947\u0924",
    syangja: "\u0938\u094D\u092F\u093E\u0919\u094D\u091C\u093E",
    tanahu: "\u0924\u0928\u0939\u0941\u0901",
    taplejung: "\u0924\u093E\u092A\u094D\u0932\u0947\u091C\u0941\u0919",
    terhathum: "\u0924\u0947\u0939\u094D\u0930\u0925\u0941\u092E",
    udayapur: "\u0909\u0926\u092F\u092A\u0941\u0930",
    // ── CITIES & LANDMARKS ──
    pokhara: "\u092A\u094B\u0916\u0930\u093E",
    pkr: "\u092A\u094B\u0916\u0930\u093E",
    biratnagar: "\u0935\u093F\u0930\u093E\u091F\u0928\u0917\u0930",
    janakpur: "\u091C\u0928\u0915\u092A\u0941\u0930",
    hetauda: "\u0939\u0947\u091F\u094C\u0902\u0921\u093E",
    hetaunda: "\u0939\u0947\u091F\u094C\u0902\u0921\u093E",
    butwal: "\u092C\u0941\u091F\u0935\u0932",
    dharan: "\u0927\u0930\u093E\u0928",
    birgunj: "\u0935\u0940\u0930\u0917\u0902\u091C",
    birganj: "\u0935\u0940\u0930\u0917\u0902\u091C",
    nepalgunj: "\u0928\u0947\u092A\u093E\u0932\u0917\u0902\u091C",
    nepalganj: "\u0928\u0947\u092A\u093E\u0932\u0917\u0902\u091C",
    bharatpur: "\u092D\u0930\u0924\u092A\u0941\u0930",
    dhangadhi: "\u0927\u0928\u0917\u0922\u0940",
    itahari: "\u0907\u091F\u0939\u0930\u0940",
    damak: "\u0926\u092E\u0915",
    birtamod: "\u092C\u093F\u0930\u094D\u0924\u093E\u092E\u094B\u0921",
    banepa: "\u092C\u0928\u0947\u092A\u093E",
    dhulikhel: "\u0927\u0941\u0932\u093F\u0916\u0947\u0932",
    nagarkot: "\u0928\u093E\u0917\u093E\u0930\u094D\u0915\u094B\u091F",
    tansen: "\u0924\u093E\u0928\u0938\u0947\u0928",
    lumbini: "\u0932\u0941\u092E\u094D\u092C\u093F\u0928\u0940",
    sagarmatha: "\u0938\u0917\u0930\u092E\u093E\u0925\u093E",
    everest: "\u090F\u092D\u0930\u0947\u0938\u094D\u091F",
    pashupatinath: "\u092A\u0936\u0941\u092A\u0924\u093F\u0928\u093E\u0925",
    swayambhunath: "\u0938\u094D\u0935\u092F\u092E\u094D\u092D\u0942\u0928\u093E\u0925",
    bouddhanath: "\u092C\u094C\u0926\u094D\u0927\u0928\u093E\u0925",
    boudha: "\u092C\u094C\u0926\u094D\u0927",
    patan: "\u092A\u093E\u091F\u0928",
    kirtipur: "\u0915\u0940\u0930\u094D\u0924\u093F\u092A\u0941\u0930",
    thamel: "\u0920\u092E\u0947\u0932",
    basantapur: "\u092C\u0938\u0928\u094D\u0924\u092A\u0941\u0930",
    durbar: "\u0926\u0930\u092C\u093E\u0930",
    marg: "\u092E\u093E\u0930\u094D\u0917",
    road: "\u0930\u094B\u0921",
    chowk: "\u091A\u094B\u0915",
    // ── NUMBERS & CURRENCY ──
    ek: "\u090F\u0915",
    dui: "\u0926\u0941\u0908",
    tin: "\u0924\u0940\u0928",
    char: "\u091A\u093E\u0930",
    panch: "\u092A\u093E\u0901\u091A",
    saat: "\u0938\u093E\u0924",
    aath: "\u0906\u0920",
    nau: "\u0928\u094C",
    das: "\u0926\u0938",
    saya: "\u0938\u092F",
    hajar: "\u0939\u091C\u093E\u0930",
    lakh: "\u0932\u093E\u0916",
    karod: "\u0915\u0930\u094B\u0921",
    rupaiya: "\u0930\u0941\u092A\u0948\u092F\u093E\u0901",
    rupiya: "\u0930\u0941\u092A\u0948\u092F\u093E\u0901",
    paisa: "\u092A\u0948\u0938\u093E",
    "1": "\u0967",
    "2": "\u0968",
    "3": "\u0969",
    "4": "\u096A",
    "5": "\u096B",
    "6": "\u096C",
    "7": "\u096D",
    "8": "\u096E",
    "9": "\u096F",
    "0": "\u0966",
    // ── COMMON FOOD & MISC ──
    khana: "\u0916\u093E\u0928\u093E",
    bhat: "\u092D\u093E\u0924",
    dal: "\u0926\u093E\u0932",
    tarkari: "\u0924\u0930\u0915\u093E\u0930\u0940",
    masu: "\u092E\u093E\u0938\u0941",
    macha: "\u092E\u093E\u091B\u093E",
    dudh: "\u0926\u0942\u0927",
    chiya: "\u091A\u093F\u092F\u093E",
    roti: "\u0930\u094B\u091F\u0940",
    momo: "\u092E\u094B\u092E\u094B",
    chowmein: "\u091A\u093E\u0909\u092E\u093F\u0928",
    ramro: "\u0930\u093E\u092E\u094D\u0930\u094B",
    naramro: "\u0928\u0930\u093E\u092E\u094D\u0930\u094B",
    thulo: "\u0920\u0942\u0932\u094B",
    sano: "\u0938\u093E\u0928\u094B",
    mahango: "\u092E\u0939\u0901\u0917\u094B",
    sasto: "\u0938\u0938\u094D\u0924\u094B",
    naya: "\u0928\u092F\u093E\u0901",
    purano: "\u092A\u0941\u0930\u093E\u0928\u094B",
    dharma: "\u0927\u0930\u094D\u092E",
    bhagwan: "\u092D\u0917\u0935\u093E\u0928",
    angrezi: "\u0905\u0902\u0917\u094D\u0930\u0947\u091C\u0940",
    english: "\u0907\u0902\u0917\u094D\u0932\u093F\u0938",
    geet: "\u0917\u0940\u0924",
    music: "\u092E\u094D\u092F\u0941\u091C\u093F\u0915",
    sangit: "\u0938\u0902\u0917\u0940\u0924",
    photo: "\u092B\u094B\u091F\u094B",
    video: "\u092D\u093F\u0921\u093F\u092F\u094B",
    phone: "\u092B\u094B\u0928",
    mobile: "\u092E\u094B\u092C\u093E\u0907\u0932",
    computer: "\u0915\u092E\u094D\u092A\u094D\u092F\u0941\u091F\u0930",
    internet: "\u0907\u0928\u094D\u091F\u0930\u0928\u0947\u091F",
    wifi: "\u0935\u093E\u0907\u092B\u093E\u0907",
    samachar: "\u0938\u092E\u093E\u091A\u093E\u0930",
    news: "\u0928\u094D\u092F\u0941\u091C",
    kura: "\u0915\u0941\u0930\u093E",
    kurakani: "\u0915\u0941\u0930\u093E\u0915\u093E\u0928\u0940",
    kitab: "\u0915\u093F\u0924\u093E\u092C",
    book: "\u092C\u0941\u0915",
    pustak: "\u092A\u0941\u0938\u094D\u0924\u0915",
    kalam: "\u0915\u0932\u092E",
    pen: "\u092A\u0947\u0928",
    name: "\u0928\u0947\u092E",
    thar: "\u0925\u0930",
    gau: "\u0917\u093E\u0909\u0901",
    gaun: "\u0917\u093E\u0909\u0901",
    sahar: "\u0936\u0939\u0930",
    city: "\u0938\u093F\u091F\u0940",
    tole: "\u091F\u094B\u0932",
    bazar: "\u092C\u091C\u093E\u0930",
    market: "\u092E\u093E\u0930\u094D\u0915\u0947\u091F",
    // ── PROFESSIONS, POSITIONS & GOVT ──
    army: "\u0906\u0930\u094D\u092E\u0940",
    police: "\u092A\u0941\u0932\u093F\u0938",
    prahari: "\u092A\u094D\u0930\u0939\u0930\u0940",
    sainik: "\u0938\u0948\u0928\u093F\u0915",
    inspector: "\u0907\u0928\u094D\u0938\u094D\u092A\u0947\u0915\u094D\u091F\u0930",
    dsp: "\u0921\u093F\u090F\u0938\u092A\u0940",
    sp: "\u090F\u0938\u092A\u0940",
    dig: "\u0921\u093F\u0906\u0907\u091C\u0940",
    igp: "\u0906\u0907\u091C\u093F\u092A\u0940",
    havaldar: "\u0939\u0935\u0932\u094D\u0926\u093E\u0930",
    sipahi: "\u0938\u093F\u092A\u093E\u0939\u0940",
    jamdar: "\u091C\u092E\u0926\u093E\u0930",
    subba: "\u0938\u0941\u092C\u094D\u092C\u093E",
    nayab: "\u0928\u093E\u092F\u092C",
    kharidar: "\u0916\u0930\u093F\u0926\u093E\u0930",
    adhikrit: "\u0905\u0927\u093F\u0915\u0943\u0924",
    officer: "\u0905\u092B\u093F\u0938\u0930",
    sachib: "\u0938\u091A\u093F\u0935",
    secretary: "\u0938\u0947\u0915\u094D\u0930\u0947\u091F\u0930\u0940",
    upsachib: "\u0909\u092A\u0938\u091A\u093F\u0935",
    mukhya: "\u092E\u0941\u0916\u094D\u092F",
    chief: "\u091A\u093F\u092B",
    clerk: "\u0915\u094D\u0932\u0930\u094D\u0915",
    lekhapal: "\u0932\u0947\u0916\u093E\u092A\u093E\u0932",
    accountant: "\u090F\u0915\u093E\u0909\u0928\u094D\u091F\u0947\u0928\u094D\u091F",
    hakim: "\u0939\u093E\u0915\u093F\u092E",
    karyalaya: "\u0915\u093E\u0930\u094D\u092F\u093E\u0932\u092F",
    office: "\u0905\u092B\u093F\u0938",
    manager: "\u092E\u094D\u092F\u093E\u0928\u0947\u091C\u0930",
    byabasthapak: "\u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E\u092A\u0915",
    staff: "\u0938\u094D\u091F\u093E\u092B",
    karmachari: "\u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940",
    security: "\u0938\u0947\u0915\u094D\u092F\u0941\u0941\u0930\u093F\u091F\u0940",
    guard: "\u0917\u093E\u0930\u094D\u0921",
    suraksha: "\u0938\u0941\u0930\u0915\u094D\u0937\u093E",
    driver: "\u0921\u094D\u0930\u093E\u0907\u092D\u0930",
    chalak: "\u091A\u093E\u0932\u0915",
    conductor: "\u0915\u0928\u094D\u0921\u0915\u094D\u091F\u0930",
    khalasi: "\u0916\u0932\u093E\u0938\u0940",
    doctor: "\u0921\u093E\u0915\u094D\u091F\u0930",
    dr: "\u0921\u093E.",
    nurse: "\u0928\u0930\u094D\u0938",
    compounder: "\u0915\u092E\u094D\u092A\u093E\u0909\u0928\u094D\u0921\u0930",
    engineer: "\u0907\u0928\u094D\u091C\u093F\u0928\u093F\u092F\u0930",
    er: "\u0907.",
    overseer: "\u0913\u092D\u0930\u0938\u093F\u092F\u0930",
    teacher: "\u091F\u093F\u091A\u0930",
    shikshak: "\u0936\u093F\u0915\u094D\u0937\u0915",
    sir: "\u0938\u0930",
    madam: "\u092E\u094D\u092F\u093E\u0921\u092E",
    miss: "\u092E\u093F\u0938",
    principal: "\u092A\u094D\u0930\u093F\u0928\u094D\u0938\u093F\u092A\u0932",
    professor: "\u092A\u094D\u0930\u094B\u092B\u0947\u0938\u0930",
    pradhyapak: "\u092A\u094D\u0930\u093E\u0927\u094D\u092F\u093E\u092A\u0915",
    lecturer: "\u0932\u0947\u0915\u094D\u091A\u0930\u0930",
    student: "\u0938\u094D\u091F\u0941\u0921\u0947\u0928\u094D\u091F",
    bidyarthi: "\u0935\u093F\u0926\u094D\u092F\u093E\u0930\u094D\u0925\u0940",
    bidesh: "\u0935\u093F\u0926\u0947\u0936",
    neta: "\u0928\u0947\u0924\u093E",
    leader: "\u0932\u093F\u0921\u0930",
    karyakarta: "\u0915\u093E\u0930\u094D\u092F\u0915\u0930\u094D\u0924\u093E",
    wada: "\u0935\u0921\u093E",
    ward: "\u0935\u093E\u0930\u094D\u0921",
    mayor: "\u092E\u0947\u092F\u0930",
    pramukh: "\u092A\u094D\u0930\u092E\u0941\u0916",
    upamayor: "\u0909\u092A\u092E\u0947\u092F\u0930",
    pilot: "\u092A\u093E\u0907\u0932\u091F",
    journalist: "\u091C\u0930\u094D\u0928\u093E\u0932\u093F\u0938\u094D\u091F",
    patrakar: "\u092A\u0924\u094D\u0930\u0915\u093E\u0930",
    lawyer: "\u0932\u092F\u0930",
    vakil: "\u0935\u0915\u093F\u0932",
    judge: "\u091C\u091C",
    nyayadhish: "\u0928\u094D\u092F\u093E\u092F\u093E\u0927\u0940\u0936",
    krishak: "\u0915\u0943\u0937\u0915",
    kisan: "\u0915\u093F\u0938\u093E\u0928",
    byapari: "\u0935\u094D\u092F\u093E\u092A\u093E\u0930\u0940",
    business: "\u092C\u093F\u091C\u0928\u0947\u0938",
    sarkar: "\u0938\u0930\u0915\u093E\u0930",
    government: "\u0917\u092D\u0930\u094D\u0928\u092E\u0947\u0928\u094D\u091F",
    desh: "\u0926\u0947\u0936",
    country: "\u0915\u0928\u094D\u091F\u094D\u0930\u0940",
    rashtra: "\u0930\u093E\u0937\u094D\u091F\u094D\u0930",
    pradhanmantri: "\u092A\u094D\u0930\u0927\u093E\u0928\u092E\u0928\u094D\u0924\u094D\u0930\u0940",
    pm: "\u092A\u093F\u090F\u092E",
    mantri: "\u092E\u0928\u094D\u0924\u094D\u0930\u0940",
    minister: "\u092E\u093F\u0928\u093F\u0938\u094D\u091F\u0930",
    nagarpalika: "\u0928\u0917\u0930\u092A\u093E\u0932\u093F\u0915\u093E",
    jilla: "\u091C\u093F\u0932\u094D\u0932\u093E",
    district: "\u0921\u093F\u0938\u094D\u091F\u094D\u0930\u093F\u0915\u094D\u091F",
    pradesh: "\u092A\u094D\u0930\u0926\u0947\u0936",
    gaunpalika: "\u0917\u093E\u0909\u0901\u092A\u093E\u0932\u093F\u0915\u093E",
    nibedan: "\u0928\u093F\u0935\u0947\u0926\u0928",
    praman: "\u092A\u094D\u0930\u092E\u093E\u0923",
    pramanpatra: "\u092A\u094D\u0930\u092E\u093E\u0923\u092A\u0924\u094D\u0930",
    nagarikta: "\u0928\u093E\u0917\u0930\u093F\u0915\u0924\u093E",
    sanvidhaan: "\u0938\u0902\u0935\u093F\u0927\u093E\u0928",
    kanun: "\u0915\u093E\u0928\u0941\u0928",
    adalat: "\u0905\u0926\u093E\u0932\u0924",
    court: "\u0915\u094B\u0930\u094D\u091F",
    shiksha: "\u0936\u093F\u0915\u094D\u0937\u093E",
    education: "\u090F\u091C\u0941\u0915\u0947\u0938\u0928",
    bidyalaya: "\u0935\u093F\u0926\u094D\u092F\u093E\u0932\u092F",
    school: "\u0938\u094D\u0915\u0941\u0932",
    vishwavidyalaya: "\u0935\u093F\u0936\u094D\u0935\u0935\u093F\u0926\u094D\u092F\u093E\u0932\u092F",
    university: "\u092F\u0941\u0928\u093F\u092D\u0930\u094D\u0938\u093F\u091F\u0940",
    aspatal: "\u0905\u0938\u094D\u092A\u0924\u093E\u0932",
    hospital: "\u0939\u0938\u094D\u092A\u093F\u091F\u0932",
    swasthya: "\u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F",
    health: "\u0939\u0947\u0932\u094D\u0925",
    // ── COMMON SURNAMES (THAR) & NAMES ──
    paudel: "\u092A\u094C\u0921\u0947\u0932",
    poudel: "\u092A\u094C\u0921\u0947\u0932",
    paudyal: "\u092A\u094C\u0921\u094D\u092F\u093E\u0932",
    shrestha: "\u0936\u094D\u0930\u0947\u0937\u094D\u0920",
    srestha: "\u0936\u094D\u0930\u0947\u0937\u094D\u0920",
    maharjan: "\u092E\u0939\u0930\u094D\u091C\u0928",
    raj: "\u0930\u093E\u091C",
    raaj: "\u0930\u093E\u091C",
    raaz: "\u0930\u093E\u091C",
    raja: "\u0930\u093E\u091C\u093E",
    raju: "\u0930\u093E\u091C\u0941",
    ram: "\u0930\u093E\u092E",
    raam: "\u0930\u093E\u092E",
    hari: "\u0939\u0930\u093F",
    shiva: "\u0936\u093F\u0935",
    sharma: "\u0936\u0930\u094D\u092E\u093E",
    acharya: "\u0906\u091A\u093E\u0930\u094D\u092F",
    thapa: "\u0925\u093E\u092A\u093E",
    khadka: "\u0916\u0921\u094D\u0915\u093E",
    karki: "\u0915\u093E\u0930\u094D\u0915\u0940",
    gurung: "\u0917\u0941\u0930\u0941\u0919",
    magar: "\u092E\u0917\u0930",
    tamang: "\u0924\u093E\u092E\u093E\u0919",
    adhikari: "\u0905\u0927\u093F\u0915\u093E\u0930\u0940",
    gautam: "\u0917\u094C\u0924\u092E",
    pokhrel: "\u092A\u094B\u0916\u0930\u0947\u0932",
    pandey: "\u092A\u093E\u0923\u094D\u0921\u0947",
    bhattarai: "\u092D\u091F\u094D\u091F\u0930\u093E\u0908",
    ghimire: "\u0918\u093F\u092E\u093F\u0930\u0947",
    dahal: "\u0926\u093E\u0939\u093E\u0932",
    basnet: "\u092C\u0938\u094D\u0928\u0947\u0924",
    regmi: "\u0930\u0947\u0917\u094D\u092E\u0940",
    subedi: "\u0938\u0941\u0935\u0947\u0926\u0940",
    neupane: "\u0928\u094D\u092F\u094C\u092A\u093E\u0928\u0947",
    pant: "\u092A\u0928\u094D\u0924",
    joshi: "\u091C\u094B\u0936\u0940",
    bhandari: "\u092D\u0923\u094D\u0921\u093E\u0930\u0940",
    singh: "\u0938\u093F\u0902\u0939",
    kumar: "\u0915\u0941\u092E\u093E\u0930",
    kumari: "\u0915\u0941\u092E\u093E\u0930\u0940",
    prakash: "\u092A\u094D\u0930\u0915\u093E\u0936",
    prasad: "\u092A\u094D\u0930\u0938\u093E\u0926",
    narayan: "\u0928\u093E\u0930\u093E\u092F\u0923",
    krishna: "\u0915\u0943\u0937\u094D\u0923",
    laxmi: "\u0932\u0915\u094D\u0937\u094D\u092E\u0940",
    lakshmi: "\u0932\u0915\u094D\u0937\u094D\u092E\u0940",
    bishnu: "\u0935\u093F\u0937\u094D\u0923\u0941",
    vishnu: "\u0935\u093F\u0937\u094D\u0923\u0941",
    bijay: "\u0935\u093F\u091C\u092F",
    vijay: "\u0935\u093F\u091C\u092F",
    maya: "\u092E\u093E\u092F\u093E",
    sita: "\u0938\u0940\u0924\u093E",
    gita: "\u0917\u0940\u0924\u093E",
    sunita: "\u0938\u0941\u0928\u093F\u0924\u093E",
    sanju: "\u0938\u0928\u094D\u091C\u0941",
    manoj: "\u092E\u0928\u094B\u091C",
    puja: "\u092A\u0942\u091C\u093E",
    pooja: "\u092A\u0942\u091C\u093E",
    samjhana: "\u0938\u092E\u094D\u091D\u0928\u093E",
    naam: "\u0928\u093E\u092E",
    nam: "\u0928\u093E\u092E",
    lai: "\u0932\u093E\u0908",
    bata: "\u092C\u093E\u091F"
  };
  var CONSONANT_KEYS = Object.keys(CONSONANTS).sort(
    (a, b) => b.length - a.length
  );
  var VOWEL_KEYS = Object.keys(VOWEL_SIGNS).sort(
    (a, b) => b.length - a.length
  );
  var INDEPENDENT_VOWEL_KEYS = Object.keys(INDEPENDENT_VOWELS).sort(
    (a, b) => b.length - a.length
  );

  // src/dom/detector.ts
  var DEVANAGARI_RE = /[\u0900-\u097F]/;
  var CONTEXT_TAGS = /* @__PURE__ */ new Set(["LABEL", "P", "TD", "TH", "TR", "LI"]);
  var SKIP_PARTS = [
    "id",
    "no",
    "num",
    "number",
    "date",
    "dob",
    "ad",
    "bs",
    "year",
    "month",
    "day",
    "ward",
    "phone",
    "mobile",
    "contact",
    "email",
    "fax",
    "amount",
    "rate",
    "qty",
    "total",
    "price",
    "citizen",
    "citizenship",
    "passport",
    "nid",
    "kitta",
    "seat",
    "code",
    "ip",
    "username",
    "password",
    "token",
    "key",
    "lat",
    "lng"
  ];
  function isDisabledRoute(disabledRoutes = []) {
    if (typeof window === "undefined" || !window.location) return false;
    const pathname = window.location.pathname || "";
    return disabledRoutes.some((pattern) => {
      if (typeof pattern === "string") return pathname.includes(pattern);
      const flags = pattern.flags.replace(/[gy]/g, "");
      return new RegExp(pattern.source, flags).test(pathname);
    });
  }
  function hasClass(el, className) {
    return !!el?.classList?.contains(className);
  }
  function getFieldName(el) {
    return (el.getAttribute("name") || el.getAttribute("id") || "").toLowerCase();
  }
  function isExplicitNepaliField(el) {
    return hasClass(el, "nepali-unicode") && el.dataset.nepaliInputAuto !== "1";
  }
  function isExplicitEnglishOnlyField(el) {
    return hasClass(el, "english-input") || hasClass(el, "english-form") || hasClass(el, "unemployment-english-only");
  }
  function isInsideEnglishContext(el) {
    if (/(^|[_-])english($|[_-])|_en$|(^|[_-])en($|[_-])/.test(getFieldName(el))) {
      return true;
    }
    let node = el;
    while (node && node !== document.documentElement) {
      if (isExplicitEnglishOnlyField(node) || hasClass(node, "eng")) {
        return true;
      }
      node = node.parentElement;
    }
    return false;
  }
  function isRawBlockedField(el) {
    const tagName = el.tagName.toLowerCase();
    const type = (el.getAttribute("type") || "").toLowerCase();
    const blocked = [
      "email",
      "number",
      "date",
      "password",
      "hidden",
      "file",
      "radio",
      "checkbox",
      "tel",
      "url"
    ];
    const inputEl = el;
    return isExplicitEnglishOnlyField(el) || blocked.includes(type) || tagName === "select" || tagName === "option" || el.isContentEditable || inputEl.readOnly || inputEl.disabled;
  }
  function hasDevanagari(text) {
    return DEVANAGARI_RE.test(String(text || ""));
  }
  function isNepaliTextContext(el) {
    if (hasDevanagari(el.getAttribute("placeholder")) || hasDevanagari(el.getAttribute("title"))) {
      return true;
    }
    let node = el;
    let depth = 0;
    while (node && node !== document.documentElement && depth < 8) {
      const tagName = node.tagName.toUpperCase();
      if ((CONTEXT_TAGS.has(tagName) || hasClass(node, "form-group") || hasClass(node, "row")) && hasDevanagari(node.textContent)) {
        return true;
      }
      if (tagName === "FORM") break;
      node = node.parentElement;
      depth++;
    }
    return false;
  }
  function isSkippedFieldName(el) {
    const fieldName = getFieldName(el);
    return SKIP_PARTS.some((part) => fieldName.includes(part));
  }
  function shouldAutoEnableNepali(el, autoEnable = true, disabledRoutes = []) {
    if (!autoEnable || isDisabledRoute(disabledRoutes) || isRawBlockedField(el))
      return false;
    if (hasClass(el, "nepali-unicode") || isInsideEnglishContext(el))
      return false;
    const tagName = el.tagName.toLowerCase();
    if (tagName !== "input" && tagName !== "textarea") return false;
    if (isSkippedFieldName(el)) return false;
    return isNepaliTextContext(el);
  }
  function shouldSkipField(el, autoEnable = true, disabledRoutes = []) {
    if (!el || isDisabledRoute(disabledRoutes)) return true;
    if (shouldAutoEnableNepali(el, autoEnable, disabledRoutes)) {
      el.classList.add("nepali-unicode");
      el.dataset.nepaliInputAuto = "1";
    }
    return isRawBlockedField(el) || isExplicitEnglishOnlyField(el) || !isExplicitNepaliField(el) && isInsideEnglishContext(el) || !hasClass(el, "nepali-unicode");
  }

  // src/dom/event-listener.ts
  var globalManagers = /* @__PURE__ */ new Set();
  var localTokens = /* @__PURE__ */ new WeakMap();
  var globalFieldOwners = /* @__PURE__ */ new WeakMap();
  var teardownGlobal = null;
  function markLocallyManaged(el, token = el) {
    let tokens = localTokens.get(el);
    if (!tokens) {
      tokens = /* @__PURE__ */ new Set();
      localTokens.set(el, tokens);
    }
    tokens.add(token);
  }
  function unmarkLocallyManaged(el, token = el) {
    const tokens = localTokens.get(el);
    if (!tokens) return;
    tokens.delete(token);
    if (tokens.size === 0) localTokens.delete(el);
  }
  function isLocallyManaged(target) {
    return typeof Element !== "undefined" && target instanceof Element && localTokens.has(target);
  }
  function activeGlobalOwner(el) {
    const owner = globalFieldOwners.get(el);
    if (!owner) return null;
    if (owner.isDestroyed() || !globalManagers.has(owner)) {
      globalFieldOwners.delete(el);
      return null;
    }
    return owner;
  }
  function claimGlobalOwner(el) {
    const existing = activeGlobalOwner(el);
    if (existing) return existing;
    for (const manager of globalManagers) {
      if (!manager.shouldSkip(el)) {
        globalFieldOwners.set(el, manager);
        return manager;
      }
    }
    return null;
  }
  function forEachManager(fn) {
    globalManagers.forEach(fn);
  }
  function installGlobalListeners() {
    if (typeof document === "undefined") return () => {
    };
    const onCompositionStart = () => {
      forEachManager((manager) => {
        manager.composing = true;
      });
    };
    const onCompositionEnd = (event) => {
      const target = event.target;
      forEachManager((manager) => {
        manager.composing = false;
      });
      if (!target || isLocallyManaged(target)) return;
      const owner = activeGlobalOwner(target) || claimGlobalOwner(target);
      if (owner) {
        owner.convertElement(target, false);
        owner.updateSuggestion(target);
      }
    };
    const onInput = (event) => {
      const target = event.target;
      if (!target || isLocallyManaged(target)) return;
      const owner = activeGlobalOwner(target) || claimGlobalOwner(target);
      if (!owner) return;
      owner.convertElement(target, false);
      owner.updateSuggestion(target);
    };
    const onFocus = (event) => {
      const target = event.target;
      if (!target || isLocallyManaged(target)) return;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        const owner = claimGlobalOwner(target);
        if (owner) owner.onFieldFocus(target);
      }
    };
    const onBlur = (event) => {
      const target = event.target;
      if (!target || isLocallyManaged(target)) return;
      const owner = activeGlobalOwner(target);
      if (owner) {
        owner.onFieldBlur(target);
        globalFieldOwners.delete(target);
      }
    };
    const onKeyDown = (event) => {
      const target = event.target;
      if (isLocallyManaged(target)) return;
      if (target && typeof target.tagName === "string") {
        const tagName = target.tagName;
        if (tagName === "INPUT" || tagName === "TEXTAREA") {
          const owner = activeGlobalOwner(target) || claimGlobalOwner(target);
          if (owner && owner.handleKeyDown(event)) return;
        }
      }
      for (const manager of globalManagers) {
        if (manager.handleKeyDown(event)) break;
      }
    };
    const onMouseDown = (event) => {
      const target = event.target;
      if (target && typeof target.closest === "function" && target.closest(".nepali-input-indicator, .nepali-input-suggestion")) {
        return;
      }
      if (target?.className?.includes?.("nepali-input-indicator")) {
        event.preventDefault();
        for (const manager of globalManagers) {
          manager.toggleMode();
          break;
        }
      } else {
        const suggestion = target?.getAttribute?.("data-nepali-suggestion");
        if (suggestion) {
          event.preventDefault();
          for (const manager of globalManagers) {
            if (manager.acceptSuggestion(suggestion)) break;
          }
        }
      }
    };
    const onSelectionChange = () => {
      forEachManager((manager) => manager.handleSelectionChange());
    };
    const onScrollOrResize = () => {
      forEachManager((manager) => manager.refreshUI());
    };
    document.addEventListener("compositionstart", onCompositionStart, true);
    document.addEventListener("compositionend", onCompositionEnd, true);
    document.addEventListener("input", onInput, true);
    document.addEventListener("focus", onFocus, true);
    document.addEventListener("blur", onBlur, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("mousedown", onMouseDown, true);
    document.addEventListener("selectionchange", onSelectionChange);
    window.addEventListener("scroll", onScrollOrResize, {
      passive: true,
      capture: true
    });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    const observer = typeof MutationObserver !== "undefined" ? new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          const el = node;
          if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
            forEachManager((manager) => manager.initField(el));
          } else if (typeof el.querySelectorAll === "function") {
            forEachManager((manager) => manager.initAll(el));
          }
        });
      });
    }) : null;
    if (observer)
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
    const onDomReady = () => {
      forEachManager((manager) => manager.initAll());
    };
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", onDomReady);
    } else {
      onDomReady();
    }
    return () => {
      document.removeEventListener("compositionstart", onCompositionStart, true);
      document.removeEventListener("compositionend", onCompositionEnd, true);
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("focus", onFocus, true);
      document.removeEventListener("blur", onBlur, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("mousedown", onMouseDown, true);
      document.removeEventListener("selectionchange", onSelectionChange);
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
      document.removeEventListener("DOMContentLoaded", onDomReady);
      if (observer) observer.disconnect();
    };
  }
  function bindGlobalManager(manager) {
    if (typeof document === "undefined" || typeof window === "undefined")
      return () => {
      };
    globalManagers.add(manager);
    if (!teardownGlobal) teardownGlobal = installGlobalListeners();
    else if (document.readyState !== "loading") manager.initAll();
    return () => {
      globalManagers.delete(manager);
      if (globalManagers.size === 0 && teardownGlobal) {
        teardownGlobal();
        teardownGlobal = null;
      }
    };
  }

  // src/dom/value.ts
  function setNativeValue(el, value) {
    if (typeof HTMLInputElement !== "undefined" && el instanceof HTMLInputElement) {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value"
      )?.set;
      if (setter) {
        setter.call(el, value);
        return;
      }
    }
    if (typeof HTMLTextAreaElement !== "undefined" && el instanceof HTMLTextAreaElement) {
      const setter = Object.getOwnPropertyDescriptor(
        HTMLTextAreaElement.prototype,
        "value"
      )?.set;
      if (setter) {
        setter.call(el, value);
        return;
      }
    }
    el.value = value;
  }

  // src/constants/traditional-map.ts
  var TRADITIONAL_KEY_MAP = {
    "`": "\u091E",
    "1": "\u0967",
    "2": "\u0968",
    "3": "\u0969",
    "4": "\u096A",
    "5": "\u096B",
    "6": "\u096C",
    "7": "\u096D",
    "8": "\u096E",
    "9": "\u096F",
    "0": "\u0966",
    "-": "-",
    "=": "\u0964",
    q: "\u0924\u094D\u0930",
    w: "\u0927",
    e: "\u092D",
    r: "\u091A",
    t: "\u0924",
    y: "\u0925",
    u: "\u0917",
    i: "\u0937",
    o: "\u092F",
    p: "\u0909",
    "[": "\u0943",
    "]": "\u0947",
    "\\": "\u094D\u0930",
    a: "\u092C",
    s: "\u0915",
    d: "\u092E",
    f: "\u093E",
    g: "\u0928",
    h: "\u091C",
    j: "\u0935",
    k: "\u092A",
    l: "\u093F",
    ";": "\u0938",
    "'": "\u0941",
    z: "\u0936",
    x: "\u0939",
    c: "\u0905",
    v: "\u0916",
    b: "\u0926",
    n: "\u0932",
    m: "\u092B",
    ",": "\u090F",
    ".": "\u0930",
    "/": "\u094D"
  };
  var TRADITIONAL_SHIFT_KEY_MAP = {
    "~": "\u091E\u094D",
    "!": "\u0967",
    "@": "\u0968",
    "#": "\u0969",
    $: "\u096A",
    "%": "\u096B",
    "^": "\u096C",
    "&": "\u096D",
    "*": "\u096E",
    "(": "\u096F",
    ")": "\u0966",
    _: "-",
    "+": "+",
    Q: "\u0924\u094D\u0924",
    W: "\u0922",
    E: "\u091D",
    R: "\u0908",
    T: "\u091F",
    Y: "\u0920",
    U: "\u0918",
    I: "\u0915\u094D\u0937",
    O: "\u0907",
    P: "\u090A",
    "{": "\u0930\u094D",
    "}": "\u0948",
    "|": "\u0936\u094D\u0930",
    A: "\u0906",
    S: "\u0936",
    D: "\u0927",
    F: "\u0942",
    G: "\u0918",
    H: "\u0905",
    J: "\u091D",
    K: "\u0916",
    L: "\u0940",
    ":": "\u0903",
    '"': "\u0942",
    Z: "\u0923",
    X: "\u0902",
    C: "\u091B",
    V: "\u0920",
    B: "\u0926\u094D\u092F",
    N: "\u0933",
    M: "\u0901",
    "<": "\u0910",
    ">": "\u0936\u094D\u0930",
    "?": "?"
  };

  // src/engine/traditional.ts
  function getTraditionalKeyValue(key) {
    return TRADITIONAL_SHIFT_KEY_MAP[key] || TRADITIONAL_KEY_MAP[key] || key;
  }

  // src/engine/transliterator.ts
  function toLowerAsciiCode(code) {
    return code >= 65 && code <= 90 ? code + 32 : code;
  }
  function isAsciiLetterCode(code) {
    return code >= 65 && code <= 90 || code >= 97 && code <= 122;
  }
  function isAsciiDigitCode(code) {
    return code >= 48 && code <= 57;
  }
  function isAsciiWordCode(code) {
    return isAsciiLetterCode(code) || isAsciiDigitCode(code);
  }
  function isAsciiLetters(word) {
    if (!word) return false;
    for (let i = 0; i < word.length; i++) {
      if (!isAsciiLetterCode(word.charCodeAt(i))) return false;
    }
    return true;
  }
  function isAsciiWordChars(word) {
    if (!word) return false;
    for (let i = 0; i < word.length; i++) {
      if (!isAsciiWordCode(word.charCodeAt(i))) return false;
    }
    return true;
  }
  function isAsciiDigit(char) {
    return char.length === 1 && isAsciiDigitCode(char.charCodeAt(0));
  }
  function equalsIgnoreCaseAt(str, index, key) {
    if (index + key.length > str.length) return false;
    for (let i = 0; i < key.length; i++) {
      if (toLowerAsciiCode(str.charCodeAt(index + i)) !== toLowerAsciiCode(key.charCodeAt(i))) {
        return false;
      }
    }
    return true;
  }
  function equalsExactAt(str, index, key) {
    if (index + key.length > str.length) return false;
    for (let i = 0; i < key.length; i++) {
      if (str.charCodeAt(index + i) !== key.charCodeAt(i)) return false;
    }
    return true;
  }
  function buildMatchIndex(keys, map) {
    const byLowerKey = /* @__PURE__ */ new Map();
    for (const key of keys) {
      const lowerKey = key.toLowerCase();
      const variants = byLowerKey.get(lowerKey);
      if (variants) variants.push(key);
      else byLowerKey.set(lowerKey, [key]);
    }
    const byFirstCode = {};
    for (const key of keys) {
      const lowerKey = key.toLowerCase();
      const code = toLowerAsciiCode(key.charCodeAt(0));
      const entry = {
        key,
        lowerKey,
        variants: byLowerKey.get(lowerKey),
        length: key.length
      };
      const bucket = byFirstCode[code];
      if (bucket) bucket.push(entry);
      else byFirstCode[code] = [entry];
    }
    return {
      byFirstCode,
      has: (key) => Object.prototype.hasOwnProperty.call(map, key)
    };
  }
  function matchAt(str, index, indexData) {
    if (index >= str.length) return "";
    const bucket = indexData.byFirstCode[toLowerAsciiCode(str.charCodeAt(index))];
    if (!bucket) return "";
    for (let b = 0; b < bucket.length; b++) {
      const entry = bucket[b];
      if (!equalsIgnoreCaseAt(str, index, entry.key)) continue;
      for (let v = 0; v < entry.variants.length; v++) {
        const variant = entry.variants[v];
        if (variant.length === entry.length && equalsExactAt(str, index, variant) && indexData.has(variant)) {
          return variant;
        }
      }
      if (indexData.has(entry.lowerKey)) return entry.lowerKey;
      if (indexData.has(entry.key)) return entry.key;
    }
    return "";
  }
  var CONSONANT_INDEX = buildMatchIndex(CONSONANT_KEYS, CONSONANTS);
  var VOWEL_INDEX = buildMatchIndex(VOWEL_KEYS, VOWEL_SIGNS);
  var INDEPENDENT_VOWEL_INDEX = buildMatchIndex(
    INDEPENDENT_VOWEL_KEYS,
    INDEPENDENT_VOWELS
  );
  function processConsonantStep(word, i, consonantKey) {
    const consonant = CONSONANTS[consonantKey] || CONSONANTS[consonantKey.toLowerCase()];
    let nextIdx = i + consonantKey.length;
    const vowelKey = matchAt(word, nextIdx, VOWEL_INDEX);
    if (vowelKey) {
      const vowelSign = VOWEL_SIGNS[vowelKey] || VOWEL_SIGNS[vowelKey.toLowerCase()] || "";
      return {
        text: consonant + vowelSign,
        nextIndex: nextIdx + vowelKey.length
      };
    }
    const nextConsonant = matchAt(word, nextIdx, CONSONANT_INDEX);
    return { text: consonant + (nextConsonant ? "\u094D" : ""), nextIndex: nextIdx };
  }
  function transliteratePhonetic(word, customWords = {}) {
    let output = "";
    let i = 0;
    while (i < word.length) {
      const char = word.charAt(i);
      if (isAsciiDigit(char)) {
        output += customWords[char] || DEFAULT_SPECIAL_WORDS[char] || char;
        i++;
        continue;
      }
      const consonantKey = matchAt(word, i, CONSONANT_INDEX);
      if (consonantKey) {
        const step = processConsonantStep(word, i, consonantKey);
        output += step.text;
        i = step.nextIndex;
        continue;
      }
      const indVowelKey = matchAt(word, i, INDEPENDENT_VOWEL_INDEX);
      if (indVowelKey) {
        output += INDEPENDENT_VOWELS[indVowelKey] || INDEPENDENT_VOWELS[indVowelKey.toLowerCase()];
        i += indVowelKey.length;
        continue;
      }
      output += word.charAt(i);
      i++;
    }
    return output;
  }
  function transliterateWord(word, customWords = {}) {
    if (!isAsciiWordChars(word)) return word;
    const lower = word.toLowerCase();
    if (customWords[lower]) return customWords[lower];
    if (DEFAULT_SPECIAL_WORDS[lower]) return DEFAULT_SPECIAL_WORDS[lower];
    return transliteratePhonetic(word, customWords);
  }
  function convertText(value, caretPosition = value.length, forceFinalWord = true, customWords = {}) {
    let result = "";
    let lastIndex = 0;
    let newCaret = caretPosition;
    const conversions = [];
    const wordPattern = /[A-Za-z0-9]+/g;
    let match;
    while ((match = wordPattern.exec(value)) !== null) {
      const words = match[0];
      const offset = match.index;
      const end = offset + words.length;
      const cursorInside = caretPosition > offset && caretPosition < end;
      const hasSeparator = end < value.length && !isAsciiWordCode(value.charCodeAt(end));
      const shouldConvert = !cursorInside && (forceFinalWord || hasSeparator);
      result += value.slice(lastIndex, offset);
      if (shouldConvert) {
        const converted = transliterateWord(words, customWords);
        result += converted;
        if (converted !== words) conversions.push({ original: words, converted });
        if (end <= caretPosition) newCaret += converted.length - words.length;
      } else {
        result += words;
      }
      lastIndex = end;
    }
    result += value.slice(lastIndex);
    return { value: result, caret: Math.max(0, newCaret), conversions };
  }
  function getCurrentRomanWordRange(value, caret = value.length) {
    let start = caret;
    let end = caret;
    while (start > 0 && isAsciiLetterCode(value.charCodeAt(start - 1))) start--;
    while (end < value.length && isAsciiLetterCode(value.charCodeAt(end))) end++;
    return { start, end, word: value.slice(start, end) };
  }
  function getSuggestions(word, customWords = {}) {
    if (!isAsciiLetters(word)) return [];
    const suggestions = [];
    const lower = word.toLowerCase();
    const special = customWords[lower] || DEFAULT_SPECIAL_WORDS[lower];
    if (special) suggestions.push(special);
    const phonetic = transliteratePhonetic(word, customWords);
    if (phonetic && phonetic !== word && !suggestions.includes(phonetic))
      suggestions.push(phonetic);
    return suggestions.slice(0, 3);
  }

  // src/events/emitter.ts
  var EventEmitter = class {
    listeners = /* @__PURE__ */ new Map();
    on(event, callback) {
      if (!this.listeners.has(event)) {
        this.listeners.set(event, /* @__PURE__ */ new Set());
      }
      this.listeners.get(event).add(callback);
      return () => this.off(event, callback);
    }
    off(event, callback) {
      this.listeners.get(event)?.delete(callback);
    }
    emit(event, ...args) {
      this.listeners.get(event)?.forEach((fn) => {
        try {
          fn(...args);
        } catch (err) {
          console.error(`Error in EventEmitter '${event}' listener:`, err);
        }
      });
    }
    clear() {
      this.listeners.clear();
    }
  };

  // src/dom/positioner.ts
  function escapeHtml(value) {
    return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
  function isDarkMode(theme) {
    if (theme === "dark") return true;
    if (theme === "light") return false;
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  }
  function getFieldRect(el) {
    const rect = el.getBoundingClientRect();
    return {
      left: window.pageXOffset + rect.left,
      top: window.pageYOffset + rect.top,
      bottom: window.pageYOffset + rect.bottom
    };
  }

  // src/ui/indicator.ts
  var IndicatorUI = class {
    constructor(onClick = () => {
    }) {
      this.onClick = onClick;
    }
    onClick;
    element = null;
    ensureElement(theme, customClass) {
      const dark = isDarkMode(theme);
      if (!this.element) {
        const indicator2 = document.createElement("span");
        indicator2.className = `nepali-input-indicator ${customClass}`.trim();
        indicator2.setAttribute("role", "status");
        indicator2.setAttribute("aria-live", "polite");
        indicator2.addEventListener("mousedown", (event) => {
          event.preventDefault();
          this.onClick();
        });
        document.body.appendChild(indicator2);
        this.element = indicator2;
      }
      const indicator = this.element;
      indicator.className = `nepali-input-indicator ${customClass}`.trim();
      indicator.style.cssText = [
        "position:absolute",
        "z-index:99999",
        "display:none",
        dark ? "background:#0f172a" : "background:#34495e",
        "color:#fff",
        "font-size:11px",
        "line-height:1",
        "padding:4px 6px",
        "border-radius:3px",
        "box-shadow:0 2px 6px rgba(0,0,0,.2)",
        "cursor:pointer"
      ].join(";");
      return indicator;
    }
    show(el, enabled, mode, theme, customClass) {
      const indicator = this.ensureElement(theme, customClass);
      const rect = getFieldRect(el);
      const modeLabel = mode === "traditional" ? "Traditional" : "Romanized";
      indicator.title = "Click or press Ctrl+Shift+Space to switch Romanized/Traditional mode";
      indicator.textContent = enabled ? `\u0928\u0947\u092A\u093E\u0932\u0940 ${modeLabel} (click switch)` : "\u0928\u0947\u092A\u093E\u0932\u0940 OFF (Ctrl+Space)";
      indicator.style.left = `${rect.left}px`;
      indicator.style.top = `${rect.top - 24}px`;
      indicator.style.display = "inline-block";
    }
    hide() {
      if (this.element) {
        this.element.style.display = "none";
      }
    }
    destroy() {
      this.hide();
      this.element?.remove();
      this.element = null;
    }
  };

  // src/ui/suggestion.ts
  var suggestionUiCounter = 0;
  var SuggestionUI = class {
    constructor(onSelect = () => {
    }) {
      this.onSelect = onSelect;
    }
    onSelect;
    element = null;
    targetEl = null;
    selectedValue = "";
    suggestions = [];
    selectedIndex = 0;
    word = "";
    dark = false;
    idPrefix = `nepali-suggestion-${++suggestionUiCounter}`;
    ensureElement(theme, customClass) {
      this.dark = isDarkMode(theme);
      if (!this.element) {
        const suggestion2 = document.createElement("div");
        suggestion2.setAttribute("role", "listbox");
        suggestion2.setAttribute(
          "aria-label",
          "Nepali transliteration suggestions"
        );
        suggestion2.addEventListener("mousedown", (event) => {
          const target = event.target;
          const option = target?.closest?.("[data-nepali-suggestion]") || target;
          const value = option?.getAttribute?.("data-nepali-suggestion");
          if (value) {
            event.preventDefault();
            this.onSelect(value);
          }
        });
        document.body.appendChild(suggestion2);
        this.element = suggestion2;
      }
      const suggestion = this.element;
      const dark = this.dark;
      suggestion.className = `nepali-input-suggestion ${customClass}`.trim();
      suggestion.style.cssText = [
        "position:absolute",
        "z-index:99998",
        "display:none",
        dark ? "background:#1e293b" : "background:#fff",
        dark ? "color:#f8fafc" : "color:#2c3e50",
        "font-size:12px",
        "line-height:1.35",
        "padding:5px 6px",
        dark ? "border:1px solid #334155" : "border:1px solid #b9c4cf",
        "border-radius:4px",
        "box-shadow:0 2px 8px rgba(0,0,0,.18)",
        "max-width:260px"
      ].join(";");
      return suggestion;
    }
    getTarget() {
      return this.targetEl;
    }
    getValue() {
      return this.selectedValue;
    }
    isVisible() {
      return Boolean(
        this.element && this.element.style.display !== "none" && this.suggestions.length
      );
    }
    getSelectedIndex() {
      return this.selectedIndex;
    }
    moveSelection(delta) {
      if (!this.suggestions.length) return;
      const count = this.suggestions.length;
      this.selectedIndex = ((this.selectedIndex + delta) % count + count) % count;
      this.selectedValue = this.suggestions[this.selectedIndex];
      this.render();
    }
    render() {
      if (!this.element) return;
      const dark = this.dark;
      const baseButtonStyle = dark ? "border:0;background:#334155;color:#38bdf8;padding:2px 6px;margin:0 3px 0 0;border-radius:3px;cursor:pointer;" : "border:0;background:#edf5ff;color:#1f5f99;padding:2px 6px;margin:0 3px 0 0;border-radius:3px;cursor:pointer;";
      const selectedButtonStyle = `${baseButtonStyle}${dark ? "outline:2px solid #38bdf8;" : "outline:2px solid #0284c7;"}`;
      const buttons = this.suggestions.map((suggestion, index) => {
        const selected = index === this.selectedIndex;
        return `<button type="button" role="option" id="${this.idPrefix}-${index}" aria-selected="${selected ? "true" : "false"}" data-nepali-suggestion="${escapeHtml(suggestion)}" style="${selected ? selectedButtonStyle : baseButtonStyle}">${escapeHtml(suggestion)}</button>`;
      }).join("");
      this.element.innerHTML = `<b>${escapeHtml(this.word)}</b> &rarr; ${buttons}<span style="color:#94a3b8;margin-left:3px;">\u2191/\u2193 Enter/Tab</span>`;
      this.element.setAttribute(
        "aria-activedescendant",
        `${this.idPrefix}-${this.selectedIndex}`
      );
    }
    show(el, word, suggestions, theme, customClass) {
      if (!suggestions.length) {
        this.hide();
        return;
      }
      this.targetEl = el;
      this.word = word;
      this.suggestions = suggestions.slice(0, 3);
      this.selectedIndex = 0;
      this.selectedValue = this.suggestions[0];
      const popup = this.ensureElement(theme, customClass);
      const rect = getFieldRect(el);
      this.render();
      popup.style.left = `${rect.left}px`;
      popup.style.top = `${rect.bottom + 3}px`;
      popup.style.display = "block";
    }
    hide() {
      this.targetEl = null;
      this.selectedValue = "";
      this.suggestions = [];
      this.selectedIndex = 0;
      this.word = "";
      if (this.element) {
        this.element.style.display = "none";
      }
    }
    destroy() {
      this.hide();
      this.element?.remove();
      this.element = null;
    }
  };

  // src/nepali-input.ts
  var DEVANAGARI_DIGIT_RE = /[0-9\u0966-\u096F]/;
  var ASCII_WORD_CHAR_RE = /[A-Za-z0-9]/;
  function isAsciiWordChar(char) {
    return char !== "" && ASCII_WORD_CHAR_RE.test(char);
  }
  function normalizeCustomWords(words) {
    const normalized = {};
    for (const [key, value] of Object.entries(words || {})) {
      normalized[key.toLowerCase()] = value;
    }
    return normalized;
  }
  var NepaliInputManager = class {
    enabled;
    mode;
    autoEnable;
    theme;
    indicatorClass;
    suggestionClass;
    disabledRoutes;
    customWords;
    emitter = new EventEmitter();
    indicatorUI;
    suggestionUI;
    composing = false;
    inserting = false;
    destroyed = false;
    activeField = null;
    globalCleanup = null;
    localCleanups = /* @__PURE__ */ new Map();
    blurTimer = null;
    themeMedia = null;
    themeMediaHandler = null;
    initializedFields = /* @__PURE__ */ new WeakSet();
    constructor(options = {}) {
      this.enabled = options.enabled ?? true;
      this.mode = options.mode ?? this.getStoredMode();
      this.autoEnable = options.autoEnable ?? true;
      this.theme = options.theme ?? "auto";
      this.indicatorClass = options.indicatorClass ?? "";
      this.suggestionClass = options.suggestionClass ?? "";
      this.disabledRoutes = options.disabledRoutes ?? [];
      this.customWords = normalizeCustomWords(options.customWords ?? {});
      this.indicatorUI = new IndicatorUI(() => {
        this.toggleMode();
      });
      this.suggestionUI = new SuggestionUI((value) => {
        this.acceptSuggestion(value);
      });
      this.initListeners(options.bindGlobal !== false);
      this.syncThemeListener();
    }
    isDestroyed() {
      return this.destroyed;
    }
    configure(options, resetMissing = false) {
      if (this.destroyed) return;
      const previousEnabled = this.enabled;
      const previousMode = this.mode;
      const previousTheme = this.theme;
      const nextEnabled = options.enabled !== void 0 ? options.enabled : resetMissing ? true : this.enabled;
      const nextMode = options.mode !== void 0 ? options.mode : resetMissing ? this.getStoredMode() : this.mode;
      const nextAutoEnable = options.autoEnable !== void 0 ? options.autoEnable : resetMissing ? true : this.autoEnable;
      const nextTheme = options.theme !== void 0 ? options.theme : resetMissing ? "auto" : this.theme;
      const nextIndicatorClass = options.indicatorClass !== void 0 ? options.indicatorClass : resetMissing ? "" : this.indicatorClass;
      const nextSuggestionClass = options.suggestionClass !== void 0 ? options.suggestionClass : resetMissing ? "" : this.suggestionClass;
      const nextDisabledRoutes = options.disabledRoutes !== void 0 ? options.disabledRoutes : resetMissing ? [] : this.disabledRoutes;
      this.enabled = nextEnabled;
      this.mode = nextMode;
      this.autoEnable = nextAutoEnable;
      this.theme = nextTheme;
      this.indicatorClass = nextIndicatorClass;
      this.suggestionClass = nextSuggestionClass;
      this.disabledRoutes = nextDisabledRoutes;
      if (options.customWords !== void 0)
        this.setCustomWords(options.customWords);
      else if (resetMissing) this.setCustomWords({});
      if (previousTheme !== this.theme) this.syncThemeListener();
      if (previousMode !== this.mode) {
        this.suggestionUI.hide();
        this.emitter.emit("modeChange", this.mode);
      }
      if (previousEnabled !== this.enabled) {
        if (!this.enabled) this.suggestionUI.hide();
        this.emitter.emit("toggle", this.enabled);
      }
      if (previousMode !== this.mode || previousEnabled !== this.enabled)
        this.refreshFieldTitles();
      if (this.activeField) this.updateUI(this.activeField);
    }
    on(event, callback) {
      if (this.destroyed) return () => {
      };
      return this.emitter.on(event, callback);
    }
    off(event, callback) {
      if (this.destroyed) return;
      this.emitter.off(event, callback);
    }
    getStoredMode() {
      try {
        return typeof window !== "undefined" && window.localStorage?.getItem("nepaliInputMode") === "traditional" ? "traditional" : "romanized";
      } catch {
        return "romanized";
      }
    }
    storeMode(mode) {
      try {
        if (typeof window !== "undefined" && window.localStorage)
          window.localStorage.setItem("nepaliInputMode", mode);
      } catch {
      }
    }
    isEnabled() {
      return this.enabled;
    }
    enable() {
      if (this.destroyed) return;
      if (this.enabled) return;
      this.enabled = true;
      this.emitter.emit("toggle", true);
      this.refreshFieldTitles();
      if (this.activeField) this.updateUI(this.activeField);
    }
    disable() {
      if (this.destroyed) return;
      if (!this.enabled) return;
      this.enabled = false;
      this.suggestionUI.hide();
      this.emitter.emit("toggle", false);
      this.refreshFieldTitles();
      if (this.activeField) this.updateUI(this.activeField);
    }
    toggle() {
      this.enabled ? this.disable() : this.enable();
    }
    getMode() {
      return this.mode;
    }
    setMode(mode) {
      if (this.destroyed) return;
      this.mode = mode;
      this.storeMode(mode);
      this.suggestionUI.hide();
      this.emitter.emit("modeChange", mode);
      this.refreshFieldTitles();
      if (this.activeField) this.updateUI(this.activeField);
    }
    toggleMode() {
      this.setMode(this.mode === "romanized" ? "traditional" : "romanized");
    }
    getCustomWords() {
      return { ...this.customWords };
    }
    addCustomWords(words) {
      if (this.destroyed) return;
      this.customWords = { ...this.customWords, ...normalizeCustomWords(words) };
      if (this.activeField) this.updateSuggestion(this.activeField);
    }
    setCustomWords(words) {
      if (this.destroyed) return;
      this.customWords = normalizeCustomWords(words);
      if (this.activeField) this.updateSuggestion(this.activeField);
    }
    removeCustomWords(words) {
      if (this.destroyed) return;
      const list = typeof words === "string" ? [words] : words;
      const next = { ...this.customWords };
      for (const word of list) delete next[word.toLowerCase()];
      this.customWords = next;
      if (this.activeField) this.updateSuggestion(this.activeField);
    }
    transliterateWord(word) {
      return transliterateWord(word, this.customWords);
    }
    convertText(value, caretPosition = value.length, forceFinalWord = true) {
      const result = convertText(
        value,
        caretPosition,
        forceFinalWord,
        this.customWords
      );
      if (!this.destroyed) {
        result.conversions.forEach(
          ({ original, converted }) => this.emitter.emit("transliterate", original, converted)
        );
      }
      return result;
    }
    getCurrentRomanWordRange(el) {
      const caret = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
      return getCurrentRomanWordRange(el.value || "", caret);
    }
    getSuggestions(word) {
      return getSuggestions(word, this.customWords);
    }
    shouldSkip(el) {
      return shouldSkipField(el, this.autoEnable, this.disabledRoutes);
    }
    convertElement(el, forceFinalWord = false) {
      if (this.destroyed || this.shouldSkip(el) || !this.enabled || this.mode !== "romanized" || this.composing || this.inserting)
        return;
      const originalValue = el.value;
      if (!ASCII_WORD_CHAR_RE.test(originalValue)) return;
      const caret = typeof el.selectionStart === "number" ? el.selectionStart : originalValue.length;
      const converted = this.convertText(originalValue, caret, forceFinalWord);
      if (converted.value !== originalValue) {
        this.applyValue(el, converted.value, converted.caret, true);
      }
    }
    applyValue(el, value, caret, dispatchChange) {
      this.inserting = true;
      setNativeValue(el, value);
      if (typeof el.setSelectionRange === "function")
        el.setSelectionRange(caret, caret);
      this.inserting = false;
      if (dispatchChange) this.dispatchChange(el);
    }
    dispatchInput(el) {
      if (typeof el.dispatchEvent !== "function" || typeof Event === "undefined")
        return;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    }
    dispatchChange(el) {
      if (typeof el.dispatchEvent !== "function" || typeof Event === "undefined")
        return;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    }
    insertTextAtCursor(el, text) {
      this.inserting = true;
      let success = false;
      try {
        if (typeof document !== "undefined" && typeof document.queryCommandSupported === "function" && document.queryCommandSupported("insertText")) {
          el.focus();
          success = document.execCommand("insertText", false, text);
        }
      } catch {
        success = false;
      }
      if (!success) {
        const start = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
        const end = typeof el.selectionEnd === "number" ? el.selectionEnd : start;
        setNativeValue(el, el.value.slice(0, start) + text + el.value.slice(end));
        if (typeof el.setSelectionRange === "function")
          el.setSelectionRange(start + text.length, start + text.length);
        this.dispatchInput(el);
      }
      this.inserting = false;
    }
    isKnownNepaliWord(token) {
      const lower = token.toLowerCase();
      return Boolean(this.customWords[lower] || DEFAULT_SPECIAL_WORDS[lower]);
    }
    looksLikeUrlOrFileToken(token) {
      if (!token) return false;
      if (/^[A-Za-z][A-Za-z0-9+.-]*:\/\//.test(token)) return true;
      if (/[@._\-]/.test(token)) return true;
      if (/^(?:https?|ftp|file|mailto|www|localhost)$/i.test(token)) return true;
      if (/\d/.test(token)) return true;
      if (/^[a-z][a-z0-9-]*$/.test(token) && !this.isKnownNepaliWord(token))
        return true;
      return false;
    }
    shouldKeepLiteralPeriod(el, start, end) {
      if (start !== end) return true;
      const value = el.value;
      const previousChar = start > 0 ? value.charAt(start - 1) : "";
      const nextChar = start < value.length ? value.charAt(start) : "";
      if (DEVANAGARI_DIGIT_RE.test(previousChar) || DEVANAGARI_DIGIT_RE.test(nextChar))
        return true;
      if (/[A-Za-z0-9]/.test(nextChar)) return true;
      const tokenMatch = /([^\s]+)$/.exec(value.slice(0, start));
      const token = tokenMatch ? tokenMatch[1] : "";
      if (!token) return false;
      if (this.looksLikeUrlOrFileToken(token)) return true;
      if (/[A-Za-z]/.test(token)) {
        const converted = this.transliterateWord(token);
        if (/[A-Za-z]/.test(converted)) return true;
      }
      return false;
    }
    shouldSkipTokenConversion(token) {
      if (!token) return false;
      if (/^[A-Za-z][A-Za-z0-9+.-]*:\/\//.test(token)) return true;
      if (/[@/\\:]/.test(token)) return true;
      if (token.includes("_")) return true;
      if (/^[a-z][a-z0-9-]*\.$/.test(token) && !this.isKnownNepaliWord(token))
        return true;
      if (/[A-Za-z]/.test(token) && /\.[A-Za-z0-9]/.test(token)) return true;
      if (/^\d+(?:\.\d+){2,}\.?$/.test(token)) return true;
      return false;
    }
    getTokenBeforeCaret(el) {
      const caret = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
      const tokenMatch = /([^\s]+)$/.exec(el.value.slice(0, caret));
      return tokenMatch ? tokenMatch[1] : "";
    }
    insertRomanizedPeriod(el) {
      const start = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
      const end = typeof el.selectionEnd === "number" ? el.selectionEnd : start;
      const previousChar = start === end && start > 0 ? el.value.charAt(start - 1) : "";
      if (previousChar === "\u0964") {
        if (typeof el.setSelectionRange === "function")
          el.setSelectionRange(start - 1, start);
        this.insertTextAtCursor(el, ".");
        return true;
      }
      const token = this.getTokenBeforeCaret(el);
      if (this.shouldKeepLiteralPeriod(el, start, end)) {
        this.insertTextAtCursor(el, ".");
        return !this.shouldSkipTokenConversion(token);
      }
      this.insertTextAtCursor(el, "\u0964");
      return true;
    }
    convertWordBeforeCaret(el) {
      if (this.destroyed || this.shouldSkip(el) || !this.enabled || this.mode !== "romanized" || this.composing || this.inserting)
        return;
      const value = el.value;
      const caret = typeof el.selectionStart === "number" ? el.selectionStart : value.length;
      let end = caret;
      while (end > 0 && !isAsciiWordChar(value.charAt(end - 1))) end--;
      if (end === 0) return;
      let start = end;
      while (start > 0 && isAsciiWordChar(value.charAt(start - 1))) start--;
      if (start === end) return;
      let tokenStart = start;
      while (tokenStart > 0 && !/\s/.test(value.charAt(tokenStart - 1)))
        tokenStart--;
      let tokenEnd = end;
      while (tokenEnd < value.length && !/\s/.test(value.charAt(tokenEnd)))
        tokenEnd++;
      if (this.shouldSkipTokenConversion(value.slice(tokenStart, tokenEnd)))
        return;
      const word = value.slice(start, end);
      const converted = this.convertText(word, word.length, true).value;
      if (converted === word) return;
      const newValue = value.slice(0, start) + converted + value.slice(end);
      this.applyValue(
        el,
        newValue,
        caret + (converted.length - word.length),
        true
      );
    }
    handleKeyDown(event) {
      if (this.destroyed) return false;
      if (event.ctrlKey && event.shiftKey && !event.altKey && (event.code === "Space" || event.keyCode === 32)) {
        this.toggleMode();
        event.preventDefault();
        return true;
      }
      if (event.ctrlKey && !event.shiftKey && !event.altKey && (event.code === "Space" || event.keyCode === 32)) {
        this.toggle();
        event.preventDefault();
        return true;
      }
      if (this.suggestionUI.isVisible()) {
        if (event.key === "ArrowDown") {
          this.suggestionUI.moveSelection(1);
          event.preventDefault();
          return true;
        }
        if (event.key === "ArrowUp") {
          this.suggestionUI.moveSelection(-1);
          event.preventDefault();
          return true;
        }
        if (event.key === "Escape") {
          this.suggestionUI.hide();
          event.preventDefault();
          return true;
        }
      }
      if ((event.key === "Enter" || event.key === "Tab") && this.suggestionUI.getValue() && this.acceptSuggestion()) {
        event.preventDefault();
        return true;
      }
      return this.handlePrintableKey(event);
    }
    handlePrintableKey(event) {
      const el = event.target;
      if (!el || this.shouldSkip(el) || !this.enabled || this.composing || event.ctrlKey || event.metaKey || event.altKey)
        return false;
      if (typeof event.key !== "string" || event.key.length !== 1 || !/^[\x20-\x7E]$/.test(event.key))
        return false;
      event.preventDefault();
      if (this.mode === "traditional") {
        this.insertTextAtCursor(el, getTraditionalKeyValue(event.key));
        this.suggestionUI.hide();
      } else {
        if (event.key === ".") {
          const convertBefore = this.insertRomanizedPeriod(el);
          if (convertBefore) this.convertWordBeforeCaret(el);
        } else {
          this.insertTextAtCursor(el, event.key);
          if (!/[A-Za-z]/.test(event.key)) this.convertWordBeforeCaret(el);
        }
        this.updateSuggestion(el);
      }
      return true;
    }
    acceptSuggestion(valueOverride) {
      if (this.destroyed) return false;
      const el = this.suggestionUI.getTarget();
      const value = valueOverride || this.suggestionUI.getValue();
      if (!el || !value) return false;
      const range = this.getCurrentRomanWordRange(el);
      if (!range.word) {
        this.suggestionUI.hide();
        return false;
      }
      this.inserting = true;
      setNativeValue(
        el,
        el.value.slice(0, range.start) + value + el.value.slice(range.end)
      );
      if (typeof el.setSelectionRange === "function")
        el.setSelectionRange(
          range.start + value.length,
          range.start + value.length
        );
      this.inserting = false;
      this.dispatchChange(el);
      this.suggestionUI.hide();
      return true;
    }
    updateSuggestion(el) {
      if (this.destroyed) return;
      if (this.shouldSkip(el) || !this.enabled || this.mode !== "romanized") {
        this.suggestionUI.hide();
        return;
      }
      const range = this.getCurrentRomanWordRange(el);
      this.suggestionUI.show(
        el,
        range.word,
        this.getSuggestions(range.word),
        this.theme,
        this.suggestionClass
      );
    }
    handleSelectionChange() {
      if (this.destroyed) return;
      if (this.activeField) this.updateSuggestion(this.activeField);
    }
    updateUI(el) {
      if (this.destroyed) return;
      if (this.shouldSkip(el)) {
        this.indicatorUI.hide();
        this.suggestionUI.hide();
        return;
      }
      this.initField(el);
      this.indicatorUI.show(
        el,
        this.enabled,
        this.mode,
        this.theme,
        this.indicatorClass
      );
      this.updateSuggestion(el);
    }
    refreshUI() {
      if (!this.destroyed && this.activeField) this.updateUI(this.activeField);
    }
    onFieldFocus(target) {
      if (this.destroyed) return;
      this.clearBlurTimer();
      this.initField(target);
      if (!this.shouldSkip(target)) this.activeField = target;
      this.updateUI(target);
    }
    onFieldBlur(target) {
      if (this.destroyed) return;
      this.convertElement(target, true);
      this.indicatorUI.hide();
      if (this.activeField === target) this.activeField = null;
      this.clearBlurTimer();
      this.blurTimer = setTimeout(() => {
        this.blurTimer = null;
        if (!this.destroyed) this.suggestionUI.hide();
      }, 120);
    }
    initField(el) {
      if (this.destroyed || this.shouldSkip(el)) return;
      this.initializedFields.add(el);
      this.applyFieldTitle(el);
      el.dataset.nepaliInputReady = "1";
    }
    applyFieldTitle(el) {
      el.setAttribute(
        "title",
        `${this.enabled ? "Nepali Unicode " + (this.mode === "traditional" ? "Traditional" : "Romanized") + " ON" : "Nepali Unicode OFF"} - Ctrl+Space ON/OFF, Ctrl+Shift+Space mode`
      );
    }
    refreshFieldTitles() {
      if (typeof document === "undefined" || typeof document.querySelectorAll !== "function")
        return;
      document.querySelectorAll("input, textarea").forEach((field) => {
        if (this.initializedFields.has(field)) this.applyFieldTitle(field);
      });
    }
    initAll(root) {
      if (this.destroyed) return;
      const scope = root || (typeof document !== "undefined" ? document : null);
      if (!scope) return;
      scope.querySelectorAll(
        "input, textarea"
      ).forEach((field) => this.initField(field));
    }
    clearBlurTimer() {
      if (this.blurTimer !== null) {
        clearTimeout(this.blurTimer);
        this.blurTimer = null;
      }
    }
    removeThemeListener() {
      if (!this.themeMedia || !this.themeMediaHandler) return;
      const media = this.themeMedia;
      if (typeof media.removeEventListener === "function")
        media.removeEventListener("change", this.themeMediaHandler);
      else if (typeof media.removeListener === "function")
        media.removeListener(this.themeMediaHandler);
      this.themeMedia = null;
      this.themeMediaHandler = null;
    }
    syncThemeListener() {
      if (this.theme !== "auto" || typeof window === "undefined" || typeof window.matchMedia !== "function") {
        this.removeThemeListener();
        return;
      }
      if (this.themeMedia) return;
      this.themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
      this.themeMediaHandler = () => {
        if (!this.destroyed && this.theme === "auto") this.refreshUI();
      };
      const media = this.themeMedia;
      if (typeof media.addEventListener === "function")
        media.addEventListener("change", this.themeMediaHandler);
      else if (typeof media.addListener === "function")
        media.addListener(this.themeMediaHandler);
    }
    /**
     * Binds this manager to one field, bypassing the shared global listeners.
     * Useful for React refs and scoped integrations. Returns a detach function.
     */
    attachField(el) {
      if (this.destroyed) return () => {
      };
      const existing = this.localCleanups.get(el);
      if (existing) return existing;
      markLocallyManaged(el, this);
      const onKeyDown = (event) => {
        this.handleKeyDown(event);
      };
      const onInput = () => {
        this.convertElement(el, false);
        this.updateSuggestion(el);
      };
      const onFocus = () => {
        this.onFieldFocus(el);
      };
      const onBlur = () => {
        this.onFieldBlur(el);
      };
      const onCompositionStart = () => {
        this.composing = true;
      };
      const onCompositionEnd = () => {
        this.composing = false;
        this.convertElement(el, false);
        this.updateSuggestion(el);
      };
      const onSelectionChange = () => {
        this.updateSuggestion(el);
      };
      el.addEventListener("keydown", onKeyDown, true);
      el.addEventListener("input", onInput, true);
      el.addEventListener("focus", onFocus, true);
      el.addEventListener("blur", onBlur, true);
      el.addEventListener("compositionstart", onCompositionStart, true);
      el.addEventListener("compositionend", onCompositionEnd, true);
      el.addEventListener("select", onSelectionChange, true);
      el.addEventListener("keyup", onSelectionChange, true);
      this.initField(el);
      const cleanup = () => {
        el.removeEventListener("keydown", onKeyDown, true);
        el.removeEventListener("input", onInput, true);
        el.removeEventListener("focus", onFocus, true);
        el.removeEventListener("blur", onBlur, true);
        el.removeEventListener("compositionstart", onCompositionStart, true);
        el.removeEventListener("compositionend", onCompositionEnd, true);
        el.removeEventListener("select", onSelectionChange, true);
        el.removeEventListener("keyup", onSelectionChange, true);
        unmarkLocallyManaged(el, this);
        this.localCleanups.delete(el);
        if (this.activeField === el) this.activeField = null;
      };
      this.localCleanups.set(el, cleanup);
      return cleanup;
    }
    detachField(el) {
      this.localCleanups.get(el)?.();
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      this.clearBlurTimer();
      this.removeThemeListener();
      if (this.globalCleanup) {
        this.globalCleanup();
        this.globalCleanup = null;
      }
      Array.from(this.localCleanups.keys()).forEach(
        (el) => this.detachField(el)
      );
      this.localCleanups.clear();
      this.suggestionUI.destroy();
      this.indicatorUI.destroy();
      this.emitter.clear();
      this.activeField = null;
    }
    initListeners(bindGlobal) {
      if (!bindGlobal) return;
      this.globalCleanup = bindGlobalManager(this);
    }
  };

  // src/react/index.ts
  function useNepaliInput(options = {}) {
    const optionsRef = (0, import_react.useRef)(options);
    optionsRef.current = options;
    const [manager, setManager] = (0, import_react.useState)(
      () => new NepaliInputManager({ ...optionsRef.current, bindGlobal: false })
    );
    const [enabled, setEnabled] = (0, import_react.useState)(manager.isEnabled());
    const [mode, setModeState] = (0, import_react.useState)(manager.getMode());
    const detachRef = (0, import_react.useRef)(null);
    const nodeRef = (0, import_react.useRef)(null);
    const ref = (0, import_react.useCallback)(
      (node) => {
        detachRef.current?.();
        detachRef.current = null;
        nodeRef.current = node;
        if (node && !manager.isDestroyed())
          detachRef.current = manager.attachField(node);
      },
      [manager]
    );
    (0, import_react.useEffect)(() => {
      if (manager.isDestroyed()) {
        const replacement = new NepaliInputManager({
          ...optionsRef.current,
          bindGlobal: false
        });
        if (nodeRef.current)
          detachRef.current = replacement.attachField(nodeRef.current);
        setManager(replacement);
        return;
      }
      setEnabled(manager.isEnabled());
      setModeState(manager.getMode());
      if (nodeRef.current && !detachRef.current) {
        detachRef.current = manager.attachField(nodeRef.current);
      }
      return () => {
        detachRef.current?.();
        detachRef.current = null;
        manager.destroy();
      };
    }, [manager]);
    const {
      enabled: optionEnabled,
      mode: optionMode,
      autoEnable,
      theme,
      indicatorClass,
      suggestionClass,
      disabledRoutes,
      customWords
    } = options;
    (0, import_react.useEffect)(() => {
      manager.configure(
        {
          enabled: optionEnabled,
          mode: optionMode,
          autoEnable,
          theme,
          indicatorClass,
          suggestionClass,
          disabledRoutes,
          customWords: customWords ?? {}
        },
        true
      );
    }, [
      manager,
      optionEnabled,
      optionMode,
      autoEnable,
      theme,
      indicatorClass,
      suggestionClass,
      disabledRoutes,
      customWords
    ]);
    (0, import_react.useEffect)(() => {
      setEnabled(manager.isEnabled());
      setModeState(manager.getMode());
      const unsubToggle = manager.on("toggle", (val) => setEnabled(Boolean(val)));
      const unsubMode = manager.on(
        "modeChange",
        (val) => setModeState(val)
      );
      return () => {
        unsubToggle();
        unsubMode();
      };
    }, [manager]);
    const toggle = (0, import_react.useCallback)(() => {
      manager.toggle();
    }, [manager]);
    const toggleMode = (0, import_react.useCallback)(() => {
      manager.toggleMode();
    }, [manager]);
    const setMode = (0, import_react.useCallback)(
      (newMode) => {
        manager.setMode(newMode);
      },
      [manager]
    );
    return {
      ref,
      enabled,
      mode,
      toggle,
      toggleMode,
      setMode,
      manager
    };
  }
  var index_default = useNepaliInput;
  return __toCommonJS(index_exports);
})();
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

react/cjs/react.development.js:
  (**
   * @license React
   * react.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
