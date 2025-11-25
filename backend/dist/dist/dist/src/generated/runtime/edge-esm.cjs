"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Sql = exports.Public = exports.PrismaClientValidationError = exports.PrismaClientUnknownRequestError = exports.PrismaClientRustPanicError = exports.PrismaClientKnownRequestError = exports.PrismaClientInitializationError = exports.MetricsClient = exports.Extensions = exports.Decimal = exports.Debug = exports.DMMF = void 0;
exports.createParam = nc;
exports.defineDmmfProperty = fc;
exports.deserializeJsonResponse = $t;
exports.deserializeRawResult = oi;
exports.dmmfToRuntimeDataModel = Il;
exports.empty = void 0;
exports.getPrismaClient = Ap;
exports.getRuntime = Jn;
exports.join = hc;
exports.makeStrictEnum = Sp;
exports.makeTypedQueryFactory = gc;
exports.objectEnumValues = void 0;
exports.raw = Ko;
exports.serializeJsonQuery = Fn;
exports.skip = void 0;
exports.sqltag = Wo;
exports.warnOnce = exports.warnEnvConflicts = void 0;
var _excluded = ["name"],
  _excluded2 = ["select", "include"],
  _excluded3 = ["select"],
  _excluded4 = ["runInTransaction", "args"],
  _excluded5 = ["clientVersion"];
var _ref, _globalThis$DEBUG, _mn$DEBUG, _globalThis$DEBUG_COL, _e7, _e8, _e9, _Class21_brand;
function _regeneratorValues(e) {
  if (null != e) {
    var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"],
      r = 0;
    if (t) return t.call(e);
    if ("function" == typeof e.next) return e;
    if (!isNaN(e.length)) return {
      next: function next() {
        return e && r >= e.length && (e = void 0), {
          value: e && e[r++],
          done: !e
        };
      }
    };
  }
  throw new TypeError(_typeof(e) + " is not iterable");
}
function _regenerator() {
  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */var e,
    t,
    r = "function" == typeof Symbol ? Symbol : {},
    n = r.iterator || "@@iterator",
    o = r.toStringTag || "@@toStringTag";
  function i(r, n, o, i) {
    var c = n && n.prototype instanceof Generator ? n : Generator,
      u = Object.create(c.prototype);
    return _regeneratorDefine2(u, "_invoke", function (r, n, o) {
      var i,
        c,
        u,
        f = 0,
        p = o || [],
        y = !1,
        G = {
          p: 0,
          n: 0,
          v: e,
          a: d,
          f: d.bind(e, 4),
          d: function d(t, r) {
            return i = t, c = 0, u = e, G.n = r, a;
          }
        };
      function d(r, n) {
        for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) {
          var o,
            i = p[t],
            d = G.p,
            l = i[2];
          r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0));
        }
        if (o || r > 1) return a;
        throw y = !0, n;
      }
      return function (o, p, l) {
        if (f > 1) throw TypeError("Generator is already running");
        for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) {
          i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u);
          try {
            if (f = 2, i) {
              if (c || (o = "next"), t = i[o]) {
                if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object");
                if (!t.done) return t;
                u = t.value, c < 2 && (c = 0);
              } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1);
              i = e;
            } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break;
          } catch (t) {
            i = e, c = 1, u = t;
          } finally {
            f = 1;
          }
        }
        return {
          value: t,
          done: y
        };
      };
    }(r, o, i), !0), u;
  }
  var a = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  t = Object.getPrototypeOf;
  var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () {
      return this;
    }), t),
    u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c);
  function f(e) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e;
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () {
    return this;
  }), _regeneratorDefine2(u, "toString", function () {
    return "[object Generator]";
  }), (_regenerator = function _regenerator() {
    return {
      w: i,
      m: f
    };
  })();
}
function _regeneratorDefine2(e, r, n, t) {
  var i = Object.defineProperty;
  try {
    i({}, "", {});
  } catch (e) {
    i = 0;
  }
  _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) {
    function o(r, n) {
      _regeneratorDefine2(e, r, function (e) {
        return this._invoke(r, n, e);
      });
    }
    r ? i ? i(e, r, {
      value: n,
      enumerable: !t,
      configurable: !t,
      writable: !t
    }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
  }, _regeneratorDefine2(e, r, n, t);
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c),
      u = i.value;
  } catch (n) {
    return void e(n);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function () {
    var t = this,
      e = arguments;
    return new Promise(function (r, o) {
      var a = n.apply(t, e);
      function _next(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
      }
      function _throw(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
      }
      _next(void 0);
    });
  };
}
function _classPrivateMethodInitSpec(e, a) {
  _checkPrivateRedeclaration(e, a), a.add(e);
}
function _assertClassBrand(e, t, n) {
  if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function _classPrivateFieldInitSpec(e, t, a) {
  _checkPrivateRedeclaration(e, t), t.set(e, a);
}
function _checkPrivateRedeclaration(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function _toArray(r) {
  return _arrayWithHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest();
}
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o,
    r,
    i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _wrapNativeSuper(t) {
  var r = "function" == typeof Map ? new Map() : void 0;
  return _wrapNativeSuper = function _wrapNativeSuper(t) {
    if (null === t || !_isNativeFunction(t)) return t;
    if ("function" != typeof t) throw new TypeError("Super expression must either be null or a function");
    if (void 0 !== r) {
      if (r.has(t)) return r.get(t);
      r.set(t, Wrapper);
    }
    function Wrapper() {
      return _construct(t, arguments, _getPrototypeOf(this).constructor);
    }
    return Wrapper.prototype = Object.create(t.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }
    }), _setPrototypeOf(Wrapper, t);
  }, _wrapNativeSuper(t);
}
function _construct(t, e, r) {
  if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, e);
  var p = new (t.bind.apply(t, o))();
  return r && _setPrototypeOf(p, r.prototype), p;
}
function _isNativeFunction(t) {
  try {
    return -1 !== Function.toString.call(t).indexOf("[native code]");
  } catch (n) {
    return "function" == typeof t;
  }
}
function _toConsumableArray(r) {
  return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread();
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArray(r) {
  if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r);
}
function _arrayWithoutHoles(r) {
  if (Array.isArray(r)) return _arrayLikeToArray(r);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[r] = t, e;
}
function _slicedToArray(r, e) {
  return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest();
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = !0,
      o = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = !0, n = r;
    } finally {
      try {
        if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _arrayWithHoles(r) {
  if (Array.isArray(r)) return r;
}
function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _defineProperties(e, r) {
  for (var t = 0; t < r.length; t++) {
    var o = r[t];
    o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: !1
  }), e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == _typeof(i) ? i : i + "";
}
function _toPrimitive(t, r) {
  if ("object" != _typeof(t) || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r || "default");
    if ("object" != _typeof(i)) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function _callSuper(t, o, e) {
  return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
}
function _possibleConstructorReturn(t, e) {
  if (e && ("object" == _typeof(e) || "function" == typeof e)) return e;
  if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
  return _assertThisInitialized(t);
}
function _assertThisInitialized(e) {
  if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch (t) {}
  return (_isNativeReflectConstruct = function _isNativeReflectConstruct() {
    return !!t;
  })();
}
function _getPrototypeOf(t) {
  return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
    return t.__proto__ || Object.getPrototypeOf(t);
  }, _getPrototypeOf(t);
}
function _inherits(t, e) {
  if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(e && e.prototype, {
    constructor: {
      value: t,
      writable: !0,
      configurable: !0
    }
  }), Object.defineProperty(t, "prototype", {
    writable: !1
  }), e && _setPrototypeOf(t, e);
}
function _setPrototypeOf(t, e) {
  return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
    return t.__proto__ = e, t;
  }, _setPrototypeOf(t, e);
}
function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
      t && (r = t);
      var _n2 = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n2 >= r.length ? {
            done: !0
          } : {
            done: !1,
            value: r[_n2++]
          };
        },
        e: function e(r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var o,
    a = !0,
    u = !1;
  return {
    s: function s() {
      t = t.call(r);
    },
    n: function n() {
      var r = t.next();
      return a = r.done, r;
    },
    e: function e(r) {
      u = !0, o = r;
    },
    f: function f() {
      try {
        a || null == t["return"] || t["return"]();
      } finally {
        if (u) throw o;
      }
    }
  };
}
function _unsupportedIterableToArray(r, a) {
  if (r) {
    if ("string" == typeof r) return _arrayLikeToArray(r, a);
    var t = {}.toString.call(r).slice(8, -1);
    return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0;
  }
}
function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
/* !!! This is code generated by Prisma. Do not edit directly. !!!
/* eslint-disable */
// biome-ignore-all lint: generated file
var ca = Object.create;
var rn = Object.defineProperty;
var pa = Object.getOwnPropertyDescriptor;
var ma = Object.getOwnPropertyNames;
var fa = Object.getPrototypeOf,
  da = Object.prototype.hasOwnProperty;
var fe = function fe(e, t) {
  return function () {
    return e && (t = e(e = 0)), t;
  };
};
var Je = function Je(e, t) {
    return function () {
      return t || e((t = {
        exports: {}
      }).exports, t), t.exports;
    };
  },
  or = function or(e, t) {
    for (var r in t) rn(e, r, {
      get: t[r],
      enumerable: !0
    });
  },
  ga = function ga(e, t, r, n) {
    if (t && _typeof(t) == "object" || typeof t == "function") {
      var _iterator = _createForOfIteratorHelper(ma(t)),
        _step;
      try {
        var _loop = function _loop() {
          var i = _step.value;
          !da.call(e, i) && i !== r && rn(e, i, {
            get: function get() {
              return t[i];
            },
            enumerable: !(n = pa(t, i)) || n.enumerable
          });
        };
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          _loop();
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    return e;
  };
var Qe = function Qe(e, t, r) {
  return r = e != null ? ca(fa(e)) : {}, ga(t || !e || !e.__esModule ? rn(r, "default", {
    value: e,
    enumerable: !0
  }) : r, e);
};
var y,
  b,
  u = fe(function () {
    "use strict";

    var _y;
    y = {
      nextTick: function nextTick(e) {
        for (var _len = arguments.length, t = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
          t[_key - 1] = arguments[_key];
        }
        setTimeout(function () {
          e.apply(void 0, t);
        }, 0);
      },
      env: {},
      version: "",
      cwd: function cwd() {
        return "/";
      },
      stderr: {},
      argv: ["/bin/node"],
      pid: 1e4
    }, _y = y, b = _y.cwd;
  });
var x,
  c = fe(function () {
    "use strict";

    var _globalThis$performan;
    x = (_globalThis$performan = globalThis.performance) !== null && _globalThis$performan !== void 0 ? _globalThis$performan : function () {
      var e = Date.now();
      return {
        now: function now() {
          return Date.now() - e;
        }
      };
    }();
  });
var E,
  p = fe(function () {
    "use strict";

    E = function E() {};
    E.prototype = E;
  });
var m = fe(function () {
  "use strict";
});
var Ti = Je(function (ze) {
  "use strict";

  f();
  u();
  c();
  p();
  m();
  var ci = function ci(e, t) {
      return function () {
        return t || e((t = {
          exports: {}
        }).exports, t), t.exports;
      };
    },
    ha = ci(function (e) {
      "use strict";

      e.byteLength = l, e.toByteArray = g, e.fromByteArray = I;
      var t = [],
        r = [],
        n = (typeof Uint8Array === "undefined" ? "undefined" : _typeof(Uint8Array)) < "u" ? Uint8Array : Array,
        i = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
      for (o = 0, s = i.length; o < s; ++o) t[o] = i[o], r[i.charCodeAt(o)] = o;
      var o, s;
      r[45] = 62, r[95] = 63;
      function a(S) {
        var C = S.length;
        if (C % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
        var M = S.indexOf("=");
        M === -1 && (M = C);
        var F = M === C ? 0 : 4 - M % 4;
        return [M, F];
      }
      function l(S) {
        var C = a(S),
          M = C[0],
          F = C[1];
        return (M + F) * 3 / 4 - F;
      }
      function d(S, C, M) {
        return (C + M) * 3 / 4 - M;
      }
      function g(S) {
        var C,
          M = a(S),
          F = M[0],
          B = M[1],
          O = new n(d(S, F, B)),
          L = 0,
          oe = B > 0 ? F - 4 : F,
          J;
        for (J = 0; J < oe; J += 4) C = r[S.charCodeAt(J)] << 18 | r[S.charCodeAt(J + 1)] << 12 | r[S.charCodeAt(J + 2)] << 6 | r[S.charCodeAt(J + 3)], O[L++] = C >> 16 & 255, O[L++] = C >> 8 & 255, O[L++] = C & 255;
        return B === 2 && (C = r[S.charCodeAt(J)] << 2 | r[S.charCodeAt(J + 1)] >> 4, O[L++] = C & 255), B === 1 && (C = r[S.charCodeAt(J)] << 10 | r[S.charCodeAt(J + 1)] << 4 | r[S.charCodeAt(J + 2)] >> 2, O[L++] = C >> 8 & 255, O[L++] = C & 255), O;
      }
      function h(S) {
        return t[S >> 18 & 63] + t[S >> 12 & 63] + t[S >> 6 & 63] + t[S & 63];
      }
      function T(S, C, M) {
        for (var F, B = [], O = C; O < M; O += 3) F = (S[O] << 16 & 16711680) + (S[O + 1] << 8 & 65280) + (S[O + 2] & 255), B.push(h(F));
        return B.join("");
      }
      function I(S) {
        for (var C, M = S.length, F = M % 3, B = [], O = 16383, L = 0, oe = M - F; L < oe; L += O) B.push(T(S, L, L + O > oe ? oe : L + O));
        return F === 1 ? (C = S[M - 1], B.push(t[C >> 2] + t[C << 4 & 63] + "==")) : F === 2 && (C = (S[M - 2] << 8) + S[M - 1], B.push(t[C >> 10] + t[C >> 4 & 63] + t[C << 2 & 63] + "=")), B.join("");
      }
    }),
    ya = ci(function (e) {
      e.read = function (t, r, n, i, o) {
        var s,
          a,
          l = o * 8 - i - 1,
          d = (1 << l) - 1,
          g = d >> 1,
          h = -7,
          T = n ? o - 1 : 0,
          I = n ? -1 : 1,
          S = t[r + T];
        for (T += I, s = S & (1 << -h) - 1, S >>= -h, h += l; h > 0; s = s * 256 + t[r + T], T += I, h -= 8);
        for (a = s & (1 << -h) - 1, s >>= -h, h += i; h > 0; a = a * 256 + t[r + T], T += I, h -= 8);
        if (s === 0) s = 1 - g;else {
          if (s === d) return a ? NaN : (S ? -1 : 1) * (1 / 0);
          a = a + Math.pow(2, i), s = s - g;
        }
        return (S ? -1 : 1) * a * Math.pow(2, s - i);
      }, e.write = function (t, r, n, i, o, s) {
        var a,
          l,
          d,
          g = s * 8 - o - 1,
          h = (1 << g) - 1,
          T = h >> 1,
          I = o === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0,
          S = i ? 0 : s - 1,
          C = i ? 1 : -1,
          M = r < 0 || r === 0 && 1 / r < 0 ? 1 : 0;
        for (r = Math.abs(r), isNaN(r) || r === 1 / 0 ? (l = isNaN(r) ? 1 : 0, a = h) : (a = Math.floor(Math.log(r) / Math.LN2), r * (d = Math.pow(2, -a)) < 1 && (a--, d *= 2), a + T >= 1 ? r += I / d : r += I * Math.pow(2, 1 - T), r * d >= 2 && (a++, d /= 2), a + T >= h ? (l = 0, a = h) : a + T >= 1 ? (l = (r * d - 1) * Math.pow(2, o), a = a + T) : (l = r * Math.pow(2, T - 1) * Math.pow(2, o), a = 0)); o >= 8; t[n + S] = l & 255, S += C, l /= 256, o -= 8);
        for (a = a << o | l, g += o; g > 0; t[n + S] = a & 255, S += C, a /= 256, g -= 8);
        t[n + S - C] |= M * 128;
      };
    }),
    nn = ha(),
    We = ya(),
    si = typeof Symbol == "function" && typeof Symbol["for"] == "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
  ze.Buffer = A;
  ze.SlowBuffer = va;
  ze.INSPECT_MAX_BYTES = 50;
  var sr = 2147483647;
  ze.kMaxLength = sr;
  A.TYPED_ARRAY_SUPPORT = wa();
  !A.TYPED_ARRAY_SUPPORT && (typeof console === "undefined" ? "undefined" : _typeof(console)) < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function wa() {
    try {
      var e = new Uint8Array(1),
        t = {
          foo: function foo() {
            return 42;
          }
        };
      return Object.setPrototypeOf(t, Uint8Array.prototype), Object.setPrototypeOf(e, t), e.foo() === 42;
    } catch (_unused) {
      return !1;
    }
  }
  Object.defineProperty(A.prototype, "parent", {
    enumerable: !0,
    get: function get() {
      if (A.isBuffer(this)) return this.buffer;
    }
  });
  Object.defineProperty(A.prototype, "offset", {
    enumerable: !0,
    get: function get() {
      if (A.isBuffer(this)) return this.byteOffset;
    }
  });
  function xe(e) {
    if (e > sr) throw new RangeError('The value "' + e + '" is invalid for option "size"');
    var t = new Uint8Array(e);
    return Object.setPrototypeOf(t, A.prototype), t;
  }
  function A(e, t, r) {
    if (typeof e == "number") {
      if (typeof t == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
      return an(e);
    }
    return pi(e, t, r);
  }
  A.poolSize = 8192;
  function pi(e, t, r) {
    if (typeof e == "string") return ba(e, t);
    if (ArrayBuffer.isView(e)) return xa(e);
    if (e == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + _typeof(e));
    if (de(e, ArrayBuffer) || e && de(e.buffer, ArrayBuffer) || (typeof SharedArrayBuffer === "undefined" ? "undefined" : _typeof(SharedArrayBuffer)) < "u" && (de(e, SharedArrayBuffer) || e && de(e.buffer, SharedArrayBuffer))) return fi(e, t, r);
    if (typeof e == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    var n = e.valueOf && e.valueOf();
    if (n != null && n !== e) return A.from(n, t, r);
    var i = Pa(e);
    if (i) return i;
    if ((typeof Symbol === "undefined" ? "undefined" : _typeof(Symbol)) < "u" && Symbol.toPrimitive != null && typeof e[Symbol.toPrimitive] == "function") return A.from(e[Symbol.toPrimitive]("string"), t, r);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + _typeof(e));
  }
  A.from = function (e, t, r) {
    return pi(e, t, r);
  };
  Object.setPrototypeOf(A.prototype, Uint8Array.prototype);
  Object.setPrototypeOf(A, Uint8Array);
  function mi(e) {
    if (typeof e != "number") throw new TypeError('"size" argument must be of type number');
    if (e < 0) throw new RangeError('The value "' + e + '" is invalid for option "size"');
  }
  function Ea(e, t, r) {
    return mi(e), e <= 0 ? xe(e) : t !== void 0 ? typeof r == "string" ? xe(e).fill(t, r) : xe(e).fill(t) : xe(e);
  }
  A.alloc = function (e, t, r) {
    return Ea(e, t, r);
  };
  function an(e) {
    return mi(e), xe(e < 0 ? 0 : ln(e) | 0);
  }
  A.allocUnsafe = function (e) {
    return an(e);
  };
  A.allocUnsafeSlow = function (e) {
    return an(e);
  };
  function ba(e, t) {
    if ((typeof t != "string" || t === "") && (t = "utf8"), !A.isEncoding(t)) throw new TypeError("Unknown encoding: " + t);
    var r = di(e, t) | 0,
      n = xe(r),
      i = n.write(e, t);
    return i !== r && (n = n.slice(0, i)), n;
  }
  function on(e) {
    var t = e.length < 0 ? 0 : ln(e.length) | 0,
      r = xe(t);
    for (var n = 0; n < t; n += 1) r[n] = e[n] & 255;
    return r;
  }
  function xa(e) {
    if (de(e, Uint8Array)) {
      var t = new Uint8Array(e);
      return fi(t.buffer, t.byteOffset, t.byteLength);
    }
    return on(e);
  }
  function fi(e, t, r) {
    if (t < 0 || e.byteLength < t) throw new RangeError('"offset" is outside of buffer bounds');
    if (e.byteLength < t + (r || 0)) throw new RangeError('"length" is outside of buffer bounds');
    var n;
    return t === void 0 && r === void 0 ? n = new Uint8Array(e) : r === void 0 ? n = new Uint8Array(e, t) : n = new Uint8Array(e, t, r), Object.setPrototypeOf(n, A.prototype), n;
  }
  function Pa(e) {
    if (A.isBuffer(e)) {
      var t = ln(e.length) | 0,
        r = xe(t);
      return r.length === 0 || e.copy(r, 0, 0, t), r;
    }
    if (e.length !== void 0) return typeof e.length != "number" || cn(e.length) ? xe(0) : on(e);
    if (e.type === "Buffer" && Array.isArray(e.data)) return on(e.data);
  }
  function ln(e) {
    if (e >= sr) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + sr.toString(16) + " bytes");
    return e | 0;
  }
  function va(e) {
    return +e != e && (e = 0), A.alloc(+e);
  }
  A.isBuffer = function (e) {
    return e != null && e._isBuffer === !0 && e !== A.prototype;
  };
  A.compare = function (e, t) {
    if (de(e, Uint8Array) && (e = A.from(e, e.offset, e.byteLength)), de(t, Uint8Array) && (t = A.from(t, t.offset, t.byteLength)), !A.isBuffer(e) || !A.isBuffer(t)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (e === t) return 0;
    var r = e.length,
      n = t.length;
    for (var i = 0, o = Math.min(r, n); i < o; ++i) if (e[i] !== t[i]) {
      r = e[i], n = t[i];
      break;
    }
    return r < n ? -1 : n < r ? 1 : 0;
  };
  A.isEncoding = function (e) {
    switch (String(e).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return !0;
      default:
        return !1;
    }
  };
  A.concat = function (e, t) {
    if (!Array.isArray(e)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (e.length === 0) return A.alloc(0);
    var r;
    if (t === void 0) for (t = 0, r = 0; r < e.length; ++r) t += e[r].length;
    var n = A.allocUnsafe(t),
      i = 0;
    for (r = 0; r < e.length; ++r) {
      var o = e[r];
      if (de(o, Uint8Array)) i + o.length > n.length ? (A.isBuffer(o) || (o = A.from(o)), o.copy(n, i)) : Uint8Array.prototype.set.call(n, o, i);else if (A.isBuffer(o)) o.copy(n, i);else throw new TypeError('"list" argument must be an Array of Buffers');
      i += o.length;
    }
    return n;
  };
  function di(e, t) {
    if (A.isBuffer(e)) return e.length;
    if (ArrayBuffer.isView(e) || de(e, ArrayBuffer)) return e.byteLength;
    if (typeof e != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + _typeof(e));
    var r = e.length,
      n = arguments.length > 2 && arguments[2] === !0;
    if (!n && r === 0) return 0;
    var i = !1;
    for (;;) switch (t) {
      case "ascii":
      case "latin1":
      case "binary":
        return r;
      case "utf8":
      case "utf-8":
        return sn(e).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return r * 2;
      case "hex":
        return r >>> 1;
      case "base64":
        return vi(e).length;
      default:
        if (i) return n ? -1 : sn(e).length;
        t = ("" + t).toLowerCase(), i = !0;
    }
  }
  A.byteLength = di;
  function Ta(e, t, r) {
    var n = !1;
    if ((t === void 0 || t < 0) && (t = 0), t > this.length || ((r === void 0 || r > this.length) && (r = this.length), r <= 0) || (r >>>= 0, t >>>= 0, r <= t)) return "";
    for (e || (e = "utf8");;) switch (e) {
      case "hex":
        return _a(this, t, r);
      case "utf8":
      case "utf-8":
        return hi(this, t, r);
      case "ascii":
        return Da(this, t, r);
      case "latin1":
      case "binary":
        return Ma(this, t, r);
      case "base64":
        return Oa(this, t, r);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return Na(this, t, r);
      default:
        if (n) throw new TypeError("Unknown encoding: " + e);
        e = (e + "").toLowerCase(), n = !0;
    }
  }
  A.prototype._isBuffer = !0;
  function Le(e, t, r) {
    var n = e[t];
    e[t] = e[r], e[r] = n;
  }
  A.prototype.swap16 = function () {
    var e = this.length;
    if (e % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var t = 0; t < e; t += 2) Le(this, t, t + 1);
    return this;
  };
  A.prototype.swap32 = function () {
    var e = this.length;
    if (e % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var t = 0; t < e; t += 4) Le(this, t, t + 3), Le(this, t + 1, t + 2);
    return this;
  };
  A.prototype.swap64 = function () {
    var e = this.length;
    if (e % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var t = 0; t < e; t += 8) Le(this, t, t + 7), Le(this, t + 1, t + 6), Le(this, t + 2, t + 5), Le(this, t + 3, t + 4);
    return this;
  };
  A.prototype.toString = function () {
    var e = this.length;
    return e === 0 ? "" : arguments.length === 0 ? hi(this, 0, e) : Ta.apply(this, arguments);
  };
  A.prototype.toLocaleString = A.prototype.toString;
  A.prototype.equals = function (e) {
    if (!A.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
    return this === e ? !0 : A.compare(this, e) === 0;
  };
  A.prototype.inspect = function () {
    var e = "",
      t = ze.INSPECT_MAX_BYTES;
    return e = this.toString("hex", 0, t).replace(/(.{2})/g, "$1 ").trim(), this.length > t && (e += " ... "), "<Buffer " + e + ">";
  };
  si && (A.prototype[si] = A.prototype.inspect);
  A.prototype.compare = function (e, t, r, n, i) {
    if (de(e, Uint8Array) && (e = A.from(e, e.offset, e.byteLength)), !A.isBuffer(e)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + _typeof(e));
    if (t === void 0 && (t = 0), r === void 0 && (r = e ? e.length : 0), n === void 0 && (n = 0), i === void 0 && (i = this.length), t < 0 || r > e.length || n < 0 || i > this.length) throw new RangeError("out of range index");
    if (n >= i && t >= r) return 0;
    if (n >= i) return -1;
    if (t >= r) return 1;
    if (t >>>= 0, r >>>= 0, n >>>= 0, i >>>= 0, this === e) return 0;
    var o = i - n,
      s = r - t,
      a = Math.min(o, s),
      l = this.slice(n, i),
      d = e.slice(t, r);
    for (var g = 0; g < a; ++g) if (l[g] !== d[g]) {
      o = l[g], s = d[g];
      break;
    }
    return o < s ? -1 : s < o ? 1 : 0;
  };
  function gi(e, t, r, n, i) {
    if (e.length === 0) return -1;
    if (typeof r == "string" ? (n = r, r = 0) : r > 2147483647 ? r = 2147483647 : r < -2147483648 && (r = -2147483648), r = +r, cn(r) && (r = i ? 0 : e.length - 1), r < 0 && (r = e.length + r), r >= e.length) {
      if (i) return -1;
      r = e.length - 1;
    } else if (r < 0) if (i) r = 0;else return -1;
    if (typeof t == "string" && (t = A.from(t, n)), A.isBuffer(t)) return t.length === 0 ? -1 : ai(e, t, r, n, i);
    if (typeof t == "number") return t = t & 255, typeof Uint8Array.prototype.indexOf == "function" ? i ? Uint8Array.prototype.indexOf.call(e, t, r) : Uint8Array.prototype.lastIndexOf.call(e, t, r) : ai(e, [t], r, n, i);
    throw new TypeError("val must be string, number or Buffer");
  }
  function ai(e, t, r, n, i) {
    var o = 1,
      s = e.length,
      a = t.length;
    if (n !== void 0 && (n = String(n).toLowerCase(), n === "ucs2" || n === "ucs-2" || n === "utf16le" || n === "utf-16le")) {
      if (e.length < 2 || t.length < 2) return -1;
      o = 2, s /= 2, a /= 2, r /= 2;
    }
    function l(g, h) {
      return o === 1 ? g[h] : g.readUInt16BE(h * o);
    }
    var d;
    if (i) {
      var g = -1;
      for (d = r; d < s; d++) if (l(e, d) === l(t, g === -1 ? 0 : d - g)) {
        if (g === -1 && (g = d), d - g + 1 === a) return g * o;
      } else g !== -1 && (d -= d - g), g = -1;
    } else for (r + a > s && (r = s - a), d = r; d >= 0; d--) {
      var _g = !0;
      for (var h = 0; h < a; h++) if (l(e, d + h) !== l(t, h)) {
        _g = !1;
        break;
      }
      if (_g) return d;
    }
    return -1;
  }
  A.prototype.includes = function (e, t, r) {
    return this.indexOf(e, t, r) !== -1;
  };
  A.prototype.indexOf = function (e, t, r) {
    return gi(this, e, t, r, !0);
  };
  A.prototype.lastIndexOf = function (e, t, r) {
    return gi(this, e, t, r, !1);
  };
  function Aa(e, t, r, n) {
    r = Number(r) || 0;
    var i = e.length - r;
    n ? (n = Number(n), n > i && (n = i)) : n = i;
    var o = t.length;
    n > o / 2 && (n = o / 2);
    var s;
    for (s = 0; s < n; ++s) {
      var a = parseInt(t.substr(s * 2, 2), 16);
      if (cn(a)) return s;
      e[r + s] = a;
    }
    return s;
  }
  function Ra(e, t, r, n) {
    return ar(sn(t, e.length - r), e, r, n);
  }
  function Ca(e, t, r, n) {
    return ar(Ba(t), e, r, n);
  }
  function Sa(e, t, r, n) {
    return ar(vi(t), e, r, n);
  }
  function Ia(e, t, r, n) {
    return ar(qa(t, e.length - r), e, r, n);
  }
  A.prototype.write = function (e, t, r, n) {
    if (t === void 0) n = "utf8", r = this.length, t = 0;else if (r === void 0 && typeof t == "string") n = t, r = this.length, t = 0;else if (isFinite(t)) t = t >>> 0, isFinite(r) ? (r = r >>> 0, n === void 0 && (n = "utf8")) : (n = r, r = void 0);else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    var i = this.length - t;
    if ((r === void 0 || r > i) && (r = i), e.length > 0 && (r < 0 || t < 0) || t > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    n || (n = "utf8");
    var o = !1;
    for (;;) switch (n) {
      case "hex":
        return Aa(this, e, t, r);
      case "utf8":
      case "utf-8":
        return Ra(this, e, t, r);
      case "ascii":
      case "latin1":
      case "binary":
        return Ca(this, e, t, r);
      case "base64":
        return Sa(this, e, t, r);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return Ia(this, e, t, r);
      default:
        if (o) throw new TypeError("Unknown encoding: " + n);
        n = ("" + n).toLowerCase(), o = !0;
    }
  };
  A.prototype.toJSON = function () {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function Oa(e, t, r) {
    return t === 0 && r === e.length ? nn.fromByteArray(e) : nn.fromByteArray(e.slice(t, r));
  }
  function hi(e, t, r) {
    r = Math.min(e.length, r);
    var n = [],
      i = t;
    for (; i < r;) {
      var o = e[i],
        s = null,
        a = o > 239 ? 4 : o > 223 ? 3 : o > 191 ? 2 : 1;
      if (i + a <= r) {
        var l = void 0,
          d = void 0,
          g = void 0,
          h = void 0;
        switch (a) {
          case 1:
            o < 128 && (s = o);
            break;
          case 2:
            l = e[i + 1], (l & 192) === 128 && (h = (o & 31) << 6 | l & 63, h > 127 && (s = h));
            break;
          case 3:
            l = e[i + 1], d = e[i + 2], (l & 192) === 128 && (d & 192) === 128 && (h = (o & 15) << 12 | (l & 63) << 6 | d & 63, h > 2047 && (h < 55296 || h > 57343) && (s = h));
            break;
          case 4:
            l = e[i + 1], d = e[i + 2], g = e[i + 3], (l & 192) === 128 && (d & 192) === 128 && (g & 192) === 128 && (h = (o & 15) << 18 | (l & 63) << 12 | (d & 63) << 6 | g & 63, h > 65535 && h < 1114112 && (s = h));
        }
      }
      s === null ? (s = 65533, a = 1) : s > 65535 && (s -= 65536, n.push(s >>> 10 & 1023 | 55296), s = 56320 | s & 1023), n.push(s), i += a;
    }
    return ka(n);
  }
  var li = 4096;
  function ka(e) {
    var t = e.length;
    if (t <= li) return String.fromCharCode.apply(String, e);
    var r = "",
      n = 0;
    for (; n < t;) r += String.fromCharCode.apply(String, e.slice(n, n += li));
    return r;
  }
  function Da(e, t, r) {
    var n = "";
    r = Math.min(e.length, r);
    for (var i = t; i < r; ++i) n += String.fromCharCode(e[i] & 127);
    return n;
  }
  function Ma(e, t, r) {
    var n = "";
    r = Math.min(e.length, r);
    for (var i = t; i < r; ++i) n += String.fromCharCode(e[i]);
    return n;
  }
  function _a(e, t, r) {
    var n = e.length;
    (!t || t < 0) && (t = 0), (!r || r < 0 || r > n) && (r = n);
    var i = "";
    for (var o = t; o < r; ++o) i += Va[e[o]];
    return i;
  }
  function Na(e, t, r) {
    var n = e.slice(t, r),
      i = "";
    for (var o = 0; o < n.length - 1; o += 2) i += String.fromCharCode(n[o] + n[o + 1] * 256);
    return i;
  }
  A.prototype.slice = function (e, t) {
    var r = this.length;
    e = ~~e, t = t === void 0 ? r : ~~t, e < 0 ? (e += r, e < 0 && (e = 0)) : e > r && (e = r), t < 0 ? (t += r, t < 0 && (t = 0)) : t > r && (t = r), t < e && (t = e);
    var n = this.subarray(e, t);
    return Object.setPrototypeOf(n, A.prototype), n;
  };
  function W(e, t, r) {
    if (e % 1 !== 0 || e < 0) throw new RangeError("offset is not uint");
    if (e + t > r) throw new RangeError("Trying to access beyond buffer length");
  }
  A.prototype.readUintLE = A.prototype.readUIntLE = function (e, t, r) {
    e = e >>> 0, t = t >>> 0, r || W(e, t, this.length);
    var n = this[e],
      i = 1,
      o = 0;
    for (; ++o < t && (i *= 256);) n += this[e + o] * i;
    return n;
  };
  A.prototype.readUintBE = A.prototype.readUIntBE = function (e, t, r) {
    e = e >>> 0, t = t >>> 0, r || W(e, t, this.length);
    var n = this[e + --t],
      i = 1;
    for (; t > 0 && (i *= 256);) n += this[e + --t] * i;
    return n;
  };
  A.prototype.readUint8 = A.prototype.readUInt8 = function (e, t) {
    return e = e >>> 0, t || W(e, 1, this.length), this[e];
  };
  A.prototype.readUint16LE = A.prototype.readUInt16LE = function (e, t) {
    return e = e >>> 0, t || W(e, 2, this.length), this[e] | this[e + 1] << 8;
  };
  A.prototype.readUint16BE = A.prototype.readUInt16BE = function (e, t) {
    return e = e >>> 0, t || W(e, 2, this.length), this[e] << 8 | this[e + 1];
  };
  A.prototype.readUint32LE = A.prototype.readUInt32LE = function (e, t) {
    return e = e >>> 0, t || W(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
  };
  A.prototype.readUint32BE = A.prototype.readUInt32BE = function (e, t) {
    return e = e >>> 0, t || W(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
  };
  A.prototype.readBigUInt64LE = Re(function (e) {
    e = e >>> 0, He(e, "offset");
    var t = this[e],
      r = this[e + 7];
    (t === void 0 || r === void 0) && xt(e, this.length - 8);
    var n = t + this[++e] * Math.pow(2, 8) + this[++e] * Math.pow(2, 16) + this[++e] * Math.pow(2, 24),
      i = this[++e] + this[++e] * Math.pow(2, 8) + this[++e] * Math.pow(2, 16) + r * Math.pow(2, 24);
    return BigInt(n) + (BigInt(i) << BigInt(32));
  });
  A.prototype.readBigUInt64BE = Re(function (e) {
    e = e >>> 0, He(e, "offset");
    var t = this[e],
      r = this[e + 7];
    (t === void 0 || r === void 0) && xt(e, this.length - 8);
    var n = t * Math.pow(2, 24) + this[++e] * Math.pow(2, 16) + this[++e] * Math.pow(2, 8) + this[++e],
      i = this[++e] * Math.pow(2, 24) + this[++e] * Math.pow(2, 16) + this[++e] * Math.pow(2, 8) + r;
    return (BigInt(n) << BigInt(32)) + BigInt(i);
  });
  A.prototype.readIntLE = function (e, t, r) {
    e = e >>> 0, t = t >>> 0, r || W(e, t, this.length);
    var n = this[e],
      i = 1,
      o = 0;
    for (; ++o < t && (i *= 256);) n += this[e + o] * i;
    return i *= 128, n >= i && (n -= Math.pow(2, 8 * t)), n;
  };
  A.prototype.readIntBE = function (e, t, r) {
    e = e >>> 0, t = t >>> 0, r || W(e, t, this.length);
    var n = t,
      i = 1,
      o = this[e + --n];
    for (; n > 0 && (i *= 256);) o += this[e + --n] * i;
    return i *= 128, o >= i && (o -= Math.pow(2, 8 * t)), o;
  };
  A.prototype.readInt8 = function (e, t) {
    return e = e >>> 0, t || W(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
  };
  A.prototype.readInt16LE = function (e, t) {
    e = e >>> 0, t || W(e, 2, this.length);
    var r = this[e] | this[e + 1] << 8;
    return r & 32768 ? r | 4294901760 : r;
  };
  A.prototype.readInt16BE = function (e, t) {
    e = e >>> 0, t || W(e, 2, this.length);
    var r = this[e + 1] | this[e] << 8;
    return r & 32768 ? r | 4294901760 : r;
  };
  A.prototype.readInt32LE = function (e, t) {
    return e = e >>> 0, t || W(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
  };
  A.prototype.readInt32BE = function (e, t) {
    return e = e >>> 0, t || W(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
  };
  A.prototype.readBigInt64LE = Re(function (e) {
    e = e >>> 0, He(e, "offset");
    var t = this[e],
      r = this[e + 7];
    (t === void 0 || r === void 0) && xt(e, this.length - 8);
    var n = this[e + 4] + this[e + 5] * Math.pow(2, 8) + this[e + 6] * Math.pow(2, 16) + (r << 24);
    return (BigInt(n) << BigInt(32)) + BigInt(t + this[++e] * Math.pow(2, 8) + this[++e] * Math.pow(2, 16) + this[++e] * Math.pow(2, 24));
  });
  A.prototype.readBigInt64BE = Re(function (e) {
    e = e >>> 0, He(e, "offset");
    var t = this[e],
      r = this[e + 7];
    (t === void 0 || r === void 0) && xt(e, this.length - 8);
    var n = (t << 24) + this[++e] * Math.pow(2, 16) + this[++e] * Math.pow(2, 8) + this[++e];
    return (BigInt(n) << BigInt(32)) + BigInt(this[++e] * Math.pow(2, 24) + this[++e] * Math.pow(2, 16) + this[++e] * Math.pow(2, 8) + r);
  });
  A.prototype.readFloatLE = function (e, t) {
    return e = e >>> 0, t || W(e, 4, this.length), We.read(this, e, !0, 23, 4);
  };
  A.prototype.readFloatBE = function (e, t) {
    return e = e >>> 0, t || W(e, 4, this.length), We.read(this, e, !1, 23, 4);
  };
  A.prototype.readDoubleLE = function (e, t) {
    return e = e >>> 0, t || W(e, 8, this.length), We.read(this, e, !0, 52, 8);
  };
  A.prototype.readDoubleBE = function (e, t) {
    return e = e >>> 0, t || W(e, 8, this.length), We.read(this, e, !1, 52, 8);
  };
  function re(e, t, r, n, i, o) {
    if (!A.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (t > i || t < o) throw new RangeError('"value" argument is out of bounds');
    if (r + n > e.length) throw new RangeError("Index out of range");
  }
  A.prototype.writeUintLE = A.prototype.writeUIntLE = function (e, t, r, n) {
    if (e = +e, t = t >>> 0, r = r >>> 0, !n) {
      var s = Math.pow(2, 8 * r) - 1;
      re(this, e, t, r, s, 0);
    }
    var i = 1,
      o = 0;
    for (this[t] = e & 255; ++o < r && (i *= 256);) this[t + o] = e / i & 255;
    return t + r;
  };
  A.prototype.writeUintBE = A.prototype.writeUIntBE = function (e, t, r, n) {
    if (e = +e, t = t >>> 0, r = r >>> 0, !n) {
      var s = Math.pow(2, 8 * r) - 1;
      re(this, e, t, r, s, 0);
    }
    var i = r - 1,
      o = 1;
    for (this[t + i] = e & 255; --i >= 0 && (o *= 256);) this[t + i] = e / o & 255;
    return t + r;
  };
  A.prototype.writeUint8 = A.prototype.writeUInt8 = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
  };
  A.prototype.writeUint16LE = A.prototype.writeUInt16LE = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 2, 65535, 0), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  };
  A.prototype.writeUint16BE = A.prototype.writeUInt16BE = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 2, 65535, 0), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  };
  A.prototype.writeUint32LE = A.prototype.writeUInt32LE = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 4, 4294967295, 0), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
  };
  A.prototype.writeUint32BE = A.prototype.writeUInt32BE = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 4, 4294967295, 0), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  };
  function yi(e, t, r, n, i) {
    Pi(t, n, i, e, r, 7);
    var o = Number(t & BigInt(4294967295));
    e[r++] = o, o = o >> 8, e[r++] = o, o = o >> 8, e[r++] = o, o = o >> 8, e[r++] = o;
    var s = Number(t >> BigInt(32) & BigInt(4294967295));
    return e[r++] = s, s = s >> 8, e[r++] = s, s = s >> 8, e[r++] = s, s = s >> 8, e[r++] = s, r;
  }
  function wi(e, t, r, n, i) {
    Pi(t, n, i, e, r, 7);
    var o = Number(t & BigInt(4294967295));
    e[r + 7] = o, o = o >> 8, e[r + 6] = o, o = o >> 8, e[r + 5] = o, o = o >> 8, e[r + 4] = o;
    var s = Number(t >> BigInt(32) & BigInt(4294967295));
    return e[r + 3] = s, s = s >> 8, e[r + 2] = s, s = s >> 8, e[r + 1] = s, s = s >> 8, e[r] = s, r + 8;
  }
  A.prototype.writeBigUInt64LE = Re(function (e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return yi(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
  });
  A.prototype.writeBigUInt64BE = Re(function (e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return wi(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
  });
  A.prototype.writeIntLE = function (e, t, r, n) {
    if (e = +e, t = t >>> 0, !n) {
      var a = Math.pow(2, 8 * r - 1);
      re(this, e, t, r, a - 1, -a);
    }
    var i = 0,
      o = 1,
      s = 0;
    for (this[t] = e & 255; ++i < r && (o *= 256);) e < 0 && s === 0 && this[t + i - 1] !== 0 && (s = 1), this[t + i] = (e / o >> 0) - s & 255;
    return t + r;
  };
  A.prototype.writeIntBE = function (e, t, r, n) {
    if (e = +e, t = t >>> 0, !n) {
      var a = Math.pow(2, 8 * r - 1);
      re(this, e, t, r, a - 1, -a);
    }
    var i = r - 1,
      o = 1,
      s = 0;
    for (this[t + i] = e & 255; --i >= 0 && (o *= 256);) e < 0 && s === 0 && this[t + i + 1] !== 0 && (s = 1), this[t + i] = (e / o >> 0) - s & 255;
    return t + r;
  };
  A.prototype.writeInt8 = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 1, 127, -128), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
  };
  A.prototype.writeInt16LE = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  };
  A.prototype.writeInt16BE = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  };
  A.prototype.writeInt32LE = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 4, 2147483647, -2147483648), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
  };
  A.prototype.writeInt32BE = function (e, t, r) {
    return e = +e, t = t >>> 0, r || re(this, e, t, 4, 2147483647, -2147483648), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  };
  A.prototype.writeBigInt64LE = Re(function (e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return yi(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  });
  A.prototype.writeBigInt64BE = Re(function (e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
    return wi(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  });
  function Ei(e, t, r, n, i, o) {
    if (r + n > e.length) throw new RangeError("Index out of range");
    if (r < 0) throw new RangeError("Index out of range");
  }
  function bi(e, t, r, n, i) {
    return t = +t, r = r >>> 0, i || Ei(e, t, r, 4, 34028234663852886e22, -34028234663852886e22), We.write(e, t, r, n, 23, 4), r + 4;
  }
  A.prototype.writeFloatLE = function (e, t, r) {
    return bi(this, e, t, !0, r);
  };
  A.prototype.writeFloatBE = function (e, t, r) {
    return bi(this, e, t, !1, r);
  };
  function xi(e, t, r, n, i) {
    return t = +t, r = r >>> 0, i || Ei(e, t, r, 8, 17976931348623157e292, -17976931348623157e292), We.write(e, t, r, n, 52, 8), r + 8;
  }
  A.prototype.writeDoubleLE = function (e, t, r) {
    return xi(this, e, t, !0, r);
  };
  A.prototype.writeDoubleBE = function (e, t, r) {
    return xi(this, e, t, !1, r);
  };
  A.prototype.copy = function (e, t, r, n) {
    if (!A.isBuffer(e)) throw new TypeError("argument should be a Buffer");
    if (r || (r = 0), !n && n !== 0 && (n = this.length), t >= e.length && (t = e.length), t || (t = 0), n > 0 && n < r && (n = r), n === r || e.length === 0 || this.length === 0) return 0;
    if (t < 0) throw new RangeError("targetStart out of bounds");
    if (r < 0 || r >= this.length) throw new RangeError("Index out of range");
    if (n < 0) throw new RangeError("sourceEnd out of bounds");
    n > this.length && (n = this.length), e.length - t < n - r && (n = e.length - t + r);
    var i = n - r;
    return this === e && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(t, r, n) : Uint8Array.prototype.set.call(e, this.subarray(r, n), t), i;
  };
  A.prototype.fill = function (e, t, r, n) {
    if (typeof e == "string") {
      if (typeof t == "string" ? (n = t, t = 0, r = this.length) : typeof r == "string" && (n = r, r = this.length), n !== void 0 && typeof n != "string") throw new TypeError("encoding must be a string");
      if (typeof n == "string" && !A.isEncoding(n)) throw new TypeError("Unknown encoding: " + n);
      if (e.length === 1) {
        var o = e.charCodeAt(0);
        (n === "utf8" && o < 128 || n === "latin1") && (e = o);
      }
    } else typeof e == "number" ? e = e & 255 : typeof e == "boolean" && (e = Number(e));
    if (t < 0 || this.length < t || this.length < r) throw new RangeError("Out of range index");
    if (r <= t) return this;
    t = t >>> 0, r = r === void 0 ? this.length : r >>> 0, e || (e = 0);
    var i;
    if (typeof e == "number") for (i = t; i < r; ++i) this[i] = e;else {
      var _o2 = A.isBuffer(e) ? e : A.from(e, n),
        s = _o2.length;
      if (s === 0) throw new TypeError('The value "' + e + '" is invalid for argument "value"');
      for (i = 0; i < r - t; ++i) this[i + t] = _o2[i % s];
    }
    return this;
  };
  var Ke = {};
  function un(e, t, r) {
    Ke[e] = /*#__PURE__*/function (_r2) {
      function _class() {
        var _this;
        _classCallCheck(this, _class);
        _this = _callSuper(this, _class), Object.defineProperty(_assertThisInitialized(_this), "message", {
          value: t.apply(_assertThisInitialized(_this), arguments),
          writable: !0,
          configurable: !0
        }), _this.name = "".concat(_this.name, " [").concat(e, "]"), _this.stack, delete _this.name;
        return _this;
      }
      _inherits(_class, _r2);
      return _createClass(_class, [{
        key: "code",
        get: function get() {
          return e;
        },
        set: function set(n) {
          Object.defineProperty(this, "code", {
            configurable: !0,
            enumerable: !0,
            value: n,
            writable: !0
          });
        }
      }, {
        key: "toString",
        value: function toString() {
          return "".concat(this.name, " [").concat(e, "]: ").concat(this.message);
        }
      }]);
    }(r);
  }
  un("ERR_BUFFER_OUT_OF_BOUNDS", function (e) {
    return e ? "".concat(e, " is outside of buffer bounds") : "Attempt to access memory outside buffer bounds";
  }, RangeError);
  un("ERR_INVALID_ARG_TYPE", function (e, t) {
    return "The \"".concat(e, "\" argument must be of type number. Received type ").concat(_typeof(t));
  }, TypeError);
  un("ERR_OUT_OF_RANGE", function (e, t, r) {
    var n = "The value of \"".concat(e, "\" is out of range."),
      i = r;
    return Number.isInteger(r) && Math.abs(r) > Math.pow(2, 32) ? i = ui(String(r)) : typeof r == "bigint" && (i = String(r), (r > Math.pow(BigInt(2), BigInt(32)) || r < -Math.pow(BigInt(2), BigInt(32))) && (i = ui(i)), i += "n"), n += " It must be ".concat(t, ". Received ").concat(i), n;
  }, RangeError);
  function ui(e) {
    var t = "",
      r = e.length,
      n = e[0] === "-" ? 1 : 0;
    for (; r >= n + 4; r -= 3) t = "_".concat(e.slice(r - 3, r)).concat(t);
    return "".concat(e.slice(0, r)).concat(t);
  }
  function Fa(e, t, r) {
    He(t, "offset"), (e[t] === void 0 || e[t + r] === void 0) && xt(t, e.length - (r + 1));
  }
  function Pi(e, t, r, n, i, o) {
    if (e > r || e < t) {
      var s = typeof t == "bigint" ? "n" : "",
        a;
      throw o > 3 ? t === 0 || t === BigInt(0) ? a = ">= 0".concat(s, " and < 2").concat(s, " ** ").concat((o + 1) * 8).concat(s) : a = ">= -(2".concat(s, " ** ").concat((o + 1) * 8 - 1).concat(s, ") and < 2 ** ").concat((o + 1) * 8 - 1).concat(s) : a = ">= ".concat(t).concat(s, " and <= ").concat(r).concat(s), new Ke.ERR_OUT_OF_RANGE("value", a, e);
    }
    Fa(n, i, o);
  }
  function He(e, t) {
    if (typeof e != "number") throw new Ke.ERR_INVALID_ARG_TYPE(t, "number", e);
  }
  function xt(e, t, r) {
    throw Math.floor(e) !== e ? (He(e, r), new Ke.ERR_OUT_OF_RANGE(r || "offset", "an integer", e)) : t < 0 ? new Ke.ERR_BUFFER_OUT_OF_BOUNDS() : new Ke.ERR_OUT_OF_RANGE(r || "offset", ">= ".concat(r ? 1 : 0, " and <= ").concat(t), e);
  }
  var La = /[^+/0-9A-Za-z-_]/g;
  function Ua(e) {
    if (e = e.split("=")[0], e = e.trim().replace(La, ""), e.length < 2) return "";
    for (; e.length % 4 !== 0;) e = e + "=";
    return e;
  }
  function sn(e, t) {
    t = t || 1 / 0;
    var r,
      n = e.length,
      i = null,
      o = [];
    for (var s = 0; s < n; ++s) {
      if (r = e.charCodeAt(s), r > 55295 && r < 57344) {
        if (!i) {
          if (r > 56319) {
            (t -= 3) > -1 && o.push(239, 191, 189);
            continue;
          } else if (s + 1 === n) {
            (t -= 3) > -1 && o.push(239, 191, 189);
            continue;
          }
          i = r;
          continue;
        }
        if (r < 56320) {
          (t -= 3) > -1 && o.push(239, 191, 189), i = r;
          continue;
        }
        r = (i - 55296 << 10 | r - 56320) + 65536;
      } else i && (t -= 3) > -1 && o.push(239, 191, 189);
      if (i = null, r < 128) {
        if ((t -= 1) < 0) break;
        o.push(r);
      } else if (r < 2048) {
        if ((t -= 2) < 0) break;
        o.push(r >> 6 | 192, r & 63 | 128);
      } else if (r < 65536) {
        if ((t -= 3) < 0) break;
        o.push(r >> 12 | 224, r >> 6 & 63 | 128, r & 63 | 128);
      } else if (r < 1114112) {
        if ((t -= 4) < 0) break;
        o.push(r >> 18 | 240, r >> 12 & 63 | 128, r >> 6 & 63 | 128, r & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return o;
  }
  function Ba(e) {
    var t = [];
    for (var r = 0; r < e.length; ++r) t.push(e.charCodeAt(r) & 255);
    return t;
  }
  function qa(e, t) {
    var r,
      n,
      i,
      o = [];
    for (var s = 0; s < e.length && !((t -= 2) < 0); ++s) r = e.charCodeAt(s), n = r >> 8, i = r % 256, o.push(i), o.push(n);
    return o;
  }
  function vi(e) {
    return nn.toByteArray(Ua(e));
  }
  function ar(e, t, r, n) {
    var i;
    for (i = 0; i < n && !(i + r >= t.length || i >= e.length); ++i) t[i + r] = e[i];
    return i;
  }
  function de(e, t) {
    return e instanceof t || e != null && e.constructor != null && e.constructor.name != null && e.constructor.name === t.name;
  }
  function cn(e) {
    return e !== e;
  }
  var Va = function () {
    var e = "0123456789abcdef",
      t = new Array(256);
    for (var r = 0; r < 16; ++r) {
      var n = r * 16;
      for (var i = 0; i < 16; ++i) t[n + i] = e[r] + e[i];
    }
    return t;
  }();
  function Re(e) {
    return (typeof BigInt === "undefined" ? "undefined" : _typeof(BigInt)) > "u" ? $a : e;
  }
  function $a() {
    throw new Error("BigInt not supported");
  }
});
var w,
  f = fe(function () {
    "use strict";

    w = Qe(Ti());
  });
function Wa() {
  return !1;
}
function fn() {
  return {
    dev: 0,
    ino: 0,
    mode: 0,
    nlink: 0,
    uid: 0,
    gid: 0,
    rdev: 0,
    size: 0,
    blksize: 0,
    blocks: 0,
    atimeMs: 0,
    mtimeMs: 0,
    ctimeMs: 0,
    birthtimeMs: 0,
    atime: new Date(),
    mtime: new Date(),
    ctime: new Date(),
    birthtime: new Date()
  };
}
function Ha() {
  return fn();
}
function za() {
  return [];
}
function Ya(e) {
  e(null, []);
}
function Za() {
  return "";
}
function Xa() {
  return "";
}
function el() {}
function tl() {}
function rl() {}
function nl() {}
function il() {}
function ol() {}
function sl() {}
function al() {}
function ll() {
  return {
    close: function close() {},
    on: function on() {},
    removeAllListeners: function removeAllListeners() {}
  };
}
function ul(e, t) {
  t(null, fn());
}
var cl,
  pl,
  ji,
  Gi = fe(function () {
    "use strict";

    f();
    u();
    c();
    p();
    m();
    cl = {}, pl = {
      existsSync: Wa,
      lstatSync: fn,
      stat: ul,
      statSync: Ha,
      readdirSync: za,
      readdir: Ya,
      readlinkSync: Za,
      realpathSync: Xa,
      chmodSync: el,
      renameSync: tl,
      mkdirSync: rl,
      rmdirSync: nl,
      rmSync: il,
      unlinkSync: ol,
      watchFile: sl,
      unwatchFile: al,
      watch: ll,
      promises: cl
    }, ji = pl;
  });
var Ji = Je(function (mf, ml) {
  ml.exports = {
    name: "@prisma/internals",
    version: "6.18.0",
    description: "This package is intended for Prisma's internal use",
    main: "dist/index.js",
    types: "dist/index.d.ts",
    repository: {
      type: "git",
      url: "https://github.com/prisma/prisma.git",
      directory: "packages/internals"
    },
    homepage: "https://www.prisma.io",
    author: "Tim Suchanek <suchanek@prisma.io>",
    bugs: "https://github.com/prisma/prisma/issues",
    license: "Apache-2.0",
    scripts: {
      dev: "DEV=true tsx helpers/build.ts",
      build: "tsx helpers/build.ts",
      test: "dotenv -e ../../.db.env -- jest --silent",
      prepublishOnly: "pnpm run build"
    },
    files: ["README.md", "dist", "!**/libquery_engine*", "!dist/get-generators/engines/*", "scripts"],
    devDependencies: {
      "@babel/helper-validator-identifier": "7.25.9",
      "@opentelemetry/api": "1.9.0",
      "@swc/core": "1.11.5",
      "@swc/jest": "0.2.37",
      "@types/babel__helper-validator-identifier": "7.15.2",
      "@types/jest": "29.5.14",
      "@types/node": "18.19.76",
      "@types/resolve": "1.20.6",
      archiver: "6.0.2",
      "checkpoint-client": "1.1.33",
      "cli-truncate": "4.0.0",
      dotenv: "16.5.0",
      empathic: "2.0.0",
      "escape-string-regexp": "5.0.0",
      execa: "8.0.1",
      "fast-glob": "3.3.3",
      "find-up": "7.0.0",
      "fp-ts": "2.16.9",
      "fs-extra": "11.3.0",
      "global-directory": "4.0.0",
      globby: "11.1.0",
      "identifier-regex": "1.0.0",
      "indent-string": "4.0.0",
      "is-windows": "1.0.2",
      "is-wsl": "3.1.0",
      jest: "29.7.0",
      "jest-junit": "16.0.0",
      kleur: "4.1.5",
      "mock-stdin": "1.0.0",
      "new-github-issue-url": "0.2.1",
      "node-fetch": "3.3.2",
      "npm-packlist": "5.1.3",
      open: "7.4.2",
      "p-map": "4.0.0",
      resolve: "1.22.10",
      "string-width": "7.2.0",
      "strip-indent": "4.0.0",
      "temp-dir": "2.0.0",
      tempy: "1.0.1",
      "terminal-link": "4.0.0",
      tmp: "0.2.3",
      "ts-pattern": "5.6.2",
      "ts-toolbelt": "9.6.0",
      typescript: "5.4.5",
      yarn: "1.22.22"
    },
    dependencies: {
      "@prisma/config": "workspace:*",
      "@prisma/debug": "workspace:*",
      "@prisma/dmmf": "workspace:*",
      "@prisma/driver-adapter-utils": "workspace:*",
      "@prisma/engines": "workspace:*",
      "@prisma/fetch-engine": "workspace:*",
      "@prisma/generator": "workspace:*",
      "@prisma/generator-helper": "workspace:*",
      "@prisma/get-platform": "workspace:*",
      "@prisma/prisma-schema-wasm": "6.18.0-8.34b5a692b7bd79939a9a2c3ef97d816e749cda2f",
      "@prisma/schema-engine-wasm": "6.18.0-8.34b5a692b7bd79939a9a2c3ef97d816e749cda2f",
      "@prisma/schema-files-loader": "workspace:*",
      arg: "5.0.2",
      prompts: "2.4.2"
    },
    peerDependencies: {
      typescript: ">=5.1.0"
    },
    peerDependenciesMeta: {
      typescript: {
        optional: !0
      }
    },
    sideEffects: !1
  };
});
function dl() {
  for (var _len2 = arguments.length, e = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
    e[_key2] = arguments[_key2];
  }
  return e.join("/");
}
function gl() {
  for (var _len3 = arguments.length, e = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
    e[_key3] = arguments[_key3];
  }
  return e.join("/");
}
function hl(e) {
  var t = Qi(e),
    r = Ki(e),
    _t$split = t.split("."),
    _t$split2 = _slicedToArray(_t$split, 2),
    n = _t$split2[0],
    i = _t$split2[1];
  return {
    root: "/",
    dir: r,
    base: t,
    ext: i,
    name: n
  };
}
function Qi(e) {
  var t = e.split("/");
  return t[t.length - 1];
}
function Ki(e) {
  return e.split("/").slice(0, -1).join("/");
}
function wl(e) {
  var t = e.split("/").filter(function (i) {
      return i !== "" && i !== ".";
    }),
    r = [];
  var _iterator2 = _createForOfIteratorHelper(t),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var i = _step2.value;
      i === ".." ? r.pop() : r.push(i);
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  var n = r.join("/");
  return e.startsWith("/") ? "/" + n : n;
}
var Wi,
  yl,
  El,
  bl,
  pr,
  Hi = fe(function () {
    "use strict";

    f();
    u();
    c();
    p();
    m();
    Wi = "/", yl = ":";
    El = {
      sep: Wi
    }, bl = {
      basename: Qi,
      delimiter: yl,
      dirname: Ki,
      join: gl,
      normalize: wl,
      parse: hl,
      posix: El,
      resolve: dl,
      sep: Wi
    }, pr = bl;
  });
var gn = Je(function (kf, vl) {
  vl.exports = {
    name: "@prisma/engines-version",
    version: "6.18.0-8.34b5a692b7bd79939a9a2c3ef97d816e749cda2f",
    main: "index.js",
    types: "index.d.ts",
    license: "Apache-2.0",
    author: "Tim Suchanek <suchanek@prisma.io>",
    prisma: {
      enginesVersion: "34b5a692b7bd79939a9a2c3ef97d816e749cda2f"
    },
    repository: {
      type: "git",
      url: "https://github.com/prisma/engines-wrapper.git",
      directory: "packages/engines-version"
    },
    devDependencies: {
      "@types/node": "18.19.76",
      typescript: "4.9.5"
    },
    files: ["index.js", "index.d.ts"],
    scripts: {
      build: "tsc -d"
    }
  };
});
var zi = Je(function (mr) {
  "use strict";

  f();
  u();
  c();
  p();
  m();
  Object.defineProperty(mr, "__esModule", {
    value: !0
  });
  mr.enginesVersion = void 0;
  mr.enginesVersion = gn().prisma.enginesVersion;
});
var Xi = Je(function (Gf, Zi) {
  "use strict";

  f();
  u();
  c();
  p();
  m();
  Zi.exports = function (e) {
    var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 1;
    var r = arguments.length > 2 ? arguments[2] : undefined;
    if (r = _objectSpread({
      indent: " ",
      includeEmptyLines: !1
    }, r), typeof e != "string") throw new TypeError("Expected `input` to be a `string`, got `".concat(_typeof(e), "`"));
    if (typeof t != "number") throw new TypeError("Expected `count` to be a `number`, got `".concat(_typeof(t), "`"));
    if (typeof r.indent != "string") throw new TypeError("Expected `options.indent` to be a `string`, got `".concat(_typeof(r.indent), "`"));
    if (t === 0) return e;
    var n = r.includeEmptyLines ? /^/gm : /^(?!\s*$)/gm;
    return e.replace(n, r.indent.repeat(t));
  };
});
var Sn = Je(function (jy, Eo) {
  "use strict";

  f();
  u();
  c();
  p();
  m();
  Eo.exports = function () {
    function e(t, r, n, i, o) {
      return t < r || n < r ? t > n ? n + 1 : t + 1 : i === o ? r : r + 1;
    }
    return function (t, r) {
      if (t === r) return 0;
      if (t.length > r.length) {
        var n = t;
        t = r, r = n;
      }
      for (var i = t.length, o = r.length; i > 0 && t.charCodeAt(i - 1) === r.charCodeAt(o - 1);) i--, o--;
      for (var s = 0; s < i && t.charCodeAt(s) === r.charCodeAt(s);) s++;
      if (i -= s, o -= s, i === 0 || o < 3) return o;
      var a = 0,
        l,
        d,
        g,
        h,
        T,
        I,
        S,
        C,
        M,
        F,
        B,
        O,
        L = [];
      for (l = 0; l < i; l++) L.push(l + 1), L.push(t.charCodeAt(s + l));
      for (var oe = L.length - 1; a < o - 3;) for (M = r.charCodeAt(s + (d = a)), F = r.charCodeAt(s + (g = a + 1)), B = r.charCodeAt(s + (h = a + 2)), O = r.charCodeAt(s + (T = a + 3)), I = a += 4, l = 0; l < oe; l += 2) S = L[l], C = L[l + 1], d = e(S, d, g, M, C), g = e(d, g, h, F, C), h = e(g, h, T, B, C), I = e(h, T, I, O, C), L[l] = I, T = h, h = g, g = d, d = S;
      for (; a < o;) for (M = r.charCodeAt(s + (d = a)), I = ++a, l = 0; l < oe; l += 2) S = L[l], L[l] = I = e(S, d, I, M, L[l + 1]), d = S;
      return I;
    };
  }();
});
var To = fe(function () {
  "use strict";

  f();
  u();
  c();
  p();
  m();
});
var Ao = fe(function () {
  "use strict";

  f();
  u();
  c();
  p();
  m();
});
var Vr,
  Qo = fe(function () {
    "use strict";

    f();
    u();
    c();
    p();
    m();
    Vr = /*#__PURE__*/function () {
      function Vr() {
        _classCallCheck(this, Vr);
        _defineProperty(this, "events", {});
      }
      return _createClass(Vr, [{
        key: "on",
        value: function on(t, r) {
          return this.events[t] || (this.events[t] = []), this.events[t].push(r), this;
        }
      }, {
        key: "emit",
        value: function emit(t) {
          for (var _len4 = arguments.length, r = new Array(_len4 > 1 ? _len4 - 1 : 0), _key4 = 1; _key4 < _len4; _key4++) {
            r[_key4 - 1] = arguments[_key4];
          }
          return this.events[t] ? (this.events[t].forEach(function (n) {
            n.apply(void 0, r);
          }), !0) : !1;
        }
      }]);
    }();
  });
f();
u();
c();
p();
m();
var Ci = exports.Extensions = {};
or(Ci, {
  defineExtension: function defineExtension() {
    return Ai;
  },
  getExtensionContext: function getExtensionContext() {
    return Ri;
  }
});
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function Ai(e) {
  return typeof e == "function" ? e : function (t) {
    return t.$extends(e);
  };
}
f();
u();
c();
p();
m();
function Ri(e) {
  return e;
}
var Ii = exports.Public = {};
or(Ii, {
  validator: function validator() {
    return Si;
  }
});
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function Si() {
  return function (t) {
    return t;
  };
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var pn,
  Oi,
  ki,
  Di,
  Mi = !0;
_typeof(y) < "u" && (_ref = y.env || {}, pn = _ref.FORCE_COLOR, Oi = _ref.NODE_DISABLE_COLORS, ki = _ref.NO_COLOR, Di = _ref.TERM, Mi = y.stdout && y.stdout.isTTY);
var ja = {
  enabled: !Oi && ki == null && Di !== "dumb" && (pn != null && pn !== "0" || Mi)
};
function j(e, t) {
  var r = new RegExp("\\x1b\\[".concat(t, "m"), "g"),
    n = "\x1B[".concat(e, "m"),
    i = "\x1B[".concat(t, "m");
  return function (o) {
    return !ja.enabled || o == null ? o : n + (~("" + o).indexOf(i) ? o.replace(r, i + n) : o) + i;
  };
}
var bm = j(0, 0),
  lr = j(1, 22),
  ur = j(2, 22),
  xm = j(3, 23),
  _i = j(4, 24),
  Pm = j(7, 27),
  vm = j(8, 28),
  Tm = j(9, 29),
  Am = j(30, 39),
  Ye = j(31, 39),
  Ni = j(32, 39),
  Fi = j(33, 39),
  Li = j(34, 39),
  Rm = j(35, 39),
  Ui = j(36, 39),
  Cm = j(37, 39),
  Bi = j(90, 39),
  Sm = j(90, 39),
  Im = j(40, 49),
  Om = j(41, 49),
  km = j(42, 49),
  Dm = j(43, 49),
  Mm = j(44, 49),
  _m = j(45, 49),
  Nm = j(46, 49),
  Fm = j(47, 49);
f();
u();
c();
p();
m();
var Ga = 100,
  qi = ["green", "yellow", "blue", "magenta", "cyan", "red"],
  cr = [],
  Vi = Date.now(),
  Ja = 0,
  mn = _typeof(y) < "u" ? y.env : {};
(_globalThis$DEBUG = globalThis.DEBUG) !== null && _globalThis$DEBUG !== void 0 ? _globalThis$DEBUG : globalThis.DEBUG = (_mn$DEBUG = mn.DEBUG) !== null && _mn$DEBUG !== void 0 ? _mn$DEBUG : "";
(_globalThis$DEBUG_COL = globalThis.DEBUG_COLORS) !== null && _globalThis$DEBUG_COL !== void 0 ? _globalThis$DEBUG_COL : globalThis.DEBUG_COLORS = mn.DEBUG_COLORS ? mn.DEBUG_COLORS === "true" : !0;
var Pt = {
  enable: function enable(e) {
    typeof e == "string" && (globalThis.DEBUG = e);
  },
  disable: function disable() {
    var e = globalThis.DEBUG;
    return globalThis.DEBUG = "", e;
  },
  enabled: function enabled(e) {
    var t = globalThis.DEBUG.split(",").map(function (i) {
        return i.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
      }),
      r = t.some(function (i) {
        return i === "" || i[0] === "-" ? !1 : e.match(RegExp(i.split("*").join(".*") + "$"));
      }),
      n = t.some(function (i) {
        return i === "" || i[0] !== "-" ? !1 : e.match(RegExp(i.slice(1).split("*").join(".*") + "$"));
      });
    return r && !n;
  },
  log: function log() {
    var _console$warn;
    for (var _len5 = arguments.length, e = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
      e[_key5] = arguments[_key5];
    }
    var t = e[0],
      r = e[1],
      n = _arrayLikeToArray(e).slice(2);
    ((_console$warn = console.warn) !== null && _console$warn !== void 0 ? _console$warn : console.log).apply(void 0, ["".concat(t, " ").concat(r)].concat(_toConsumableArray(n)));
  },
  formatters: {}
};
function Qa(e) {
  var t = {
      color: qi[Ja++ % qi.length],
      enabled: Pt.enabled(e),
      namespace: e,
      log: Pt.log,
      extend: function extend() {}
    },
    r = function r() {
      var i = t.enabled,
        o = t.namespace,
        s = t.color,
        a = t.log;
      for (var _len6 = arguments.length, n = new Array(_len6), _key6 = 0; _key6 < _len6; _key6++) {
        n[_key6] = arguments[_key6];
      }
      if (n.length !== 0 && cr.push([o].concat(n)), cr.length > Ga && cr.shift(), Pt.enabled(o) || i) {
        var l = n.map(function (g) {
            return typeof g == "string" ? g : Ka(g);
          }),
          d = "+".concat(Date.now() - Vi, "ms");
        Vi = Date.now(), a.apply(void 0, [o].concat(_toConsumableArray(l), [d]));
      }
    };
  return new Proxy(r, {
    get: function get(n, i) {
      return t[i];
    },
    set: function set(n, i, o) {
      return t[i] = o;
    }
  });
}
var Z = exports.Debug = new Proxy(Qa, {
  get: function get(e, t) {
    return Pt[t];
  },
  set: function set(e, t, r) {
    return Pt[t] = r;
  }
});
function Ka(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 2;
  var r = new Set();
  return JSON.stringify(e, function (n, i) {
    if (_typeof(i) == "object" && i !== null) {
      if (r.has(i)) return "[Circular *]";
      r.add(i);
    } else if (typeof i == "bigint") return i.toString();
    return i;
  }, t);
}
function $i() {
  cr.length = 0;
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var fl = Ji(),
  dn = fl.version;
f();
u();
c();
p();
m();
function Ze(e) {
  var t = xl();
  return t || ((e === null || e === void 0 ? void 0 : e.config.engineType) === "library" ? "library" : (e === null || e === void 0 ? void 0 : e.config.engineType) === "binary" ? "binary" : (e === null || e === void 0 ? void 0 : e.config.engineType) === "client" ? "client" : Pl());
}
function xl() {
  var e = y.env.PRISMA_CLIENT_ENGINE_TYPE;
  return e === "library" ? "library" : e === "binary" ? "binary" : e === "client" ? "client" : void 0;
}
function Pl() {
  return "library";
}
f();
u();
c();
p();
m();
var Yi = "prisma+postgres",
  fr = "".concat(Yi, ":");
function dr(e) {
  var _e$toString$startsWit;
  return (_e$toString$startsWit = e === null || e === void 0 ? void 0 : e.toString().startsWith("".concat(fr, "//"))) !== null && _e$toString$startsWit !== void 0 ? _e$toString$startsWit : !1;
}
function hn(e) {
  if (!dr(e)) return !1;
  var _URL = new URL(e),
    t = _URL.host;
  return t.includes("localhost") || t.includes("127.0.0.1") || t.includes("[::1]");
}
var Tt = {};
or(Tt, {
  error: function error() {
    return Rl;
  },
  info: function info() {
    return Al;
  },
  log: function log() {
    return Tl;
  },
  query: function query() {
    return Cl;
  },
  should: function should() {
    return eo;
  },
  tags: function tags() {
    return vt;
  },
  warn: function warn() {
    return yn;
  }
});
f();
u();
c();
p();
m();
var vt = {
    error: Ye("prisma:error"),
    warn: Fi("prisma:warn"),
    info: Ui("prisma:info"),
    query: Li("prisma:query")
  },
  eo = {
    warn: function warn() {
      return !y.env.PRISMA_DISABLE_WARNINGS;
    }
  };
function Tl() {
  var _console;
  (_console = console).log.apply(_console, arguments);
}
function yn(e) {
  var _console2;
  for (var _len7 = arguments.length, t = new Array(_len7 > 1 ? _len7 - 1 : 0), _key7 = 1; _key7 < _len7; _key7++) {
    t[_key7 - 1] = arguments[_key7];
  }
  eo.warn() && (_console2 = console).warn.apply(_console2, ["".concat(vt.warn, " ").concat(e)].concat(t));
}
function Al(e) {
  var _console3;
  for (var _len8 = arguments.length, t = new Array(_len8 > 1 ? _len8 - 1 : 0), _key8 = 1; _key8 < _len8; _key8++) {
    t[_key8 - 1] = arguments[_key8];
  }
  (_console3 = console).info.apply(_console3, ["".concat(vt.info, " ").concat(e)].concat(t));
}
function Rl(e) {
  var _console4;
  for (var _len9 = arguments.length, t = new Array(_len9 > 1 ? _len9 - 1 : 0), _key9 = 1; _key9 < _len9; _key9++) {
    t[_key9 - 1] = arguments[_key9];
  }
  (_console4 = console).error.apply(_console4, ["".concat(vt.error, " ").concat(e)].concat(t));
}
function Cl(e) {
  var _console5;
  for (var _len0 = arguments.length, t = new Array(_len0 > 1 ? _len0 - 1 : 0), _key0 = 1; _key0 < _len0; _key0++) {
    t[_key0 - 1] = arguments[_key0];
  }
  (_console5 = console).log.apply(_console5, ["".concat(vt.query, " ").concat(e)].concat(t));
}
f();
u();
c();
p();
m();
function Ue(e, t) {
  throw new Error(t);
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function wn() {
  var _ref2 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    _ref2$onlyFirst = _ref2.onlyFirst,
    e = _ref2$onlyFirst === void 0 ? !1 : _ref2$onlyFirst;
  var r = ["[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?(?:\\u0007|\\u001B\\u005C|\\u009C))", "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-nq-uy=><~]))"].join("|");
  return new RegExp(r, e ? void 0 : "g");
}
var Sl = wn();
function En(e) {
  if (typeof e != "string") throw new TypeError("Expected a `string`, got `".concat(_typeof(e), "`"));
  return e.replace(Sl, "");
}
f();
u();
c();
p();
m();
function bn(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
f();
u();
c();
p();
m();
function gr(e, t) {
  var r = {};
  for (var _i2 = 0, _Object$keys = Object.keys(e); _i2 < _Object$keys.length; _i2++) {
    var n = _Object$keys[_i2];
    r[n] = t(e[n], n);
  }
  return r;
}
f();
u();
c();
p();
m();
function xn(e, t) {
  if (e.length === 0) return;
  var r = e[0];
  for (var n = 1; n < e.length; n++) t(r, e[n]) < 0 && (r = e[n]);
  return r;
}
f();
u();
c();
p();
m();
function N(e, t) {
  Object.defineProperty(e, "name", {
    value: t,
    configurable: !0
  });
}
f();
u();
c();
p();
m();
var to = new Set(),
  hr = exports.warnOnce = function hr(e, t) {
    for (var _len1 = arguments.length, r = new Array(_len1 > 2 ? _len1 - 2 : 0), _key1 = 2; _key1 < _len1; _key1++) {
      r[_key1 - 2] = arguments[_key1];
    }
    to.has(e) || (to.add(e), yn.apply(void 0, [t].concat(r)));
  };
var Q = exports.PrismaClientInitializationError = /*#__PURE__*/function (_Error) {
  function e(t, r, n) {
    var _this2;
    _classCallCheck(this, e);
    _this2 = _callSuper(this, e, [t]), _defineProperty(_assertThisInitialized(_this2), "clientVersion", void 0), _defineProperty(_assertThisInitialized(_this2), "errorCode", void 0), _defineProperty(_assertThisInitialized(_this2), "retryable", void 0), _this2.name = "PrismaClientInitializationError", _this2.clientVersion = r, _this2.errorCode = n, Error.captureStackTrace(e);
    return _this2;
  }
  _inherits(e, _Error);
  return _createClass(e, [{
    key: Symbol.toStringTag,
    get: function get() {
      return "PrismaClientInitializationError";
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(Error));
N(Q, "PrismaClientInitializationError");
f();
u();
c();
p();
m();
var se = exports.PrismaClientKnownRequestError = /*#__PURE__*/function (_Error2) {
  function se(t, _ref3) {
    var _this3;
    var r = _ref3.code,
      n = _ref3.clientVersion,
      i = _ref3.meta,
      o = _ref3.batchRequestIdx;
    _classCallCheck(this, se);
    _this3 = _callSuper(this, se, [t]), _defineProperty(_assertThisInitialized(_this3), "code", void 0), _defineProperty(_assertThisInitialized(_this3), "meta", void 0), _defineProperty(_assertThisInitialized(_this3), "clientVersion", void 0), _defineProperty(_assertThisInitialized(_this3), "batchRequestIdx", void 0), _this3.name = "PrismaClientKnownRequestError", _this3.code = r, _this3.clientVersion = n, _this3.meta = i, Object.defineProperty(_assertThisInitialized(_this3), "batchRequestIdx", {
      value: o,
      enumerable: !1,
      writable: !0
    });
    return _this3;
  }
  _inherits(se, _Error2);
  return _createClass(se, [{
    key: Symbol.toStringTag,
    get: function get() {
      return "PrismaClientKnownRequestError";
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(Error));
N(se, "PrismaClientKnownRequestError");
f();
u();
c();
p();
m();
var Ce = exports.PrismaClientRustPanicError = /*#__PURE__*/function (_Error3) {
  function Ce(t, r) {
    var _this4;
    _classCallCheck(this, Ce);
    _this4 = _callSuper(this, Ce, [t]), _defineProperty(_assertThisInitialized(_this4), "clientVersion", void 0), _this4.name = "PrismaClientRustPanicError", _this4.clientVersion = r;
    return _this4;
  }
  _inherits(Ce, _Error3);
  return _createClass(Ce, [{
    key: Symbol.toStringTag,
    get: function get() {
      return "PrismaClientRustPanicError";
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(Error));
N(Ce, "PrismaClientRustPanicError");
f();
u();
c();
p();
m();
var ae = exports.PrismaClientUnknownRequestError = /*#__PURE__*/function (_Error4) {
  function ae(t, _ref4) {
    var _this5;
    var r = _ref4.clientVersion,
      n = _ref4.batchRequestIdx;
    _classCallCheck(this, ae);
    _this5 = _callSuper(this, ae, [t]), _defineProperty(_assertThisInitialized(_this5), "clientVersion", void 0), _defineProperty(_assertThisInitialized(_this5), "batchRequestIdx", void 0), _this5.name = "PrismaClientUnknownRequestError", _this5.clientVersion = r, Object.defineProperty(_assertThisInitialized(_this5), "batchRequestIdx", {
      value: n,
      writable: !0,
      enumerable: !1
    });
    return _this5;
  }
  _inherits(ae, _Error4);
  return _createClass(ae, [{
    key: Symbol.toStringTag,
    get: function get() {
      return "PrismaClientUnknownRequestError";
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(Error));
N(ae, "PrismaClientUnknownRequestError");
f();
u();
c();
p();
m();
var ee = exports.PrismaClientValidationError = /*#__PURE__*/function (_Error5) {
  function ee(t, _ref5) {
    var _this6;
    var r = _ref5.clientVersion;
    _classCallCheck(this, ee);
    _this6 = _callSuper(this, ee, [t]), _defineProperty(_assertThisInitialized(_this6), "name", "PrismaClientValidationError"), _defineProperty(_assertThisInitialized(_this6), "clientVersion", void 0), _this6.clientVersion = r;
    return _this6;
  }
  _inherits(ee, _Error5);
  return _createClass(ee, [{
    key: Symbol.toStringTag,
    get: function get() {
      return "PrismaClientValidationError";
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(Error));
N(ee, "PrismaClientValidationError");
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var ge = /*#__PURE__*/function () {
  function ge() {
    _classCallCheck(this, ge);
    _defineProperty(this, "_map", new Map());
  }
  return _createClass(ge, [{
    key: "get",
    value: function get(t) {
      var _this$_map$get;
      return (_this$_map$get = this._map.get(t)) === null || _this$_map$get === void 0 ? void 0 : _this$_map$get.value;
    }
  }, {
    key: "set",
    value: function set(t, r) {
      this._map.set(t, {
        value: r
      });
    }
  }, {
    key: "getOrCreate",
    value: function getOrCreate(t, r) {
      var n = this._map.get(t);
      if (n) return n.value;
      var i = r();
      return this.set(t, i), i;
    }
  }]);
}();
f();
u();
c();
p();
m();
function Se(e) {
  return e.substring(0, 1).toLowerCase() + e.substring(1);
}
f();
u();
c();
p();
m();
function no(e, t) {
  var r = {};
  var _iterator3 = _createForOfIteratorHelper(e),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var n = _step3.value;
      var i = n[t];
      r[i] = n;
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return r;
}
f();
u();
c();
p();
m();
function At(e) {
  var t;
  return {
    get: function get() {
      return t || (t = {
        value: e()
      }), t.value;
    }
  };
}
f();
u();
c();
p();
m();
function Il(e) {
  return {
    models: Pn(e.models),
    enums: Pn(e.enums),
    types: Pn(e.types)
  };
}
function Pn(e) {
  var t = {};
  var _iterator4 = _createForOfIteratorHelper(e),
    _step4;
  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var _ref6 = _step4.value;
      var r = _ref6.name,
        n = _objectWithoutProperties(_ref6, _excluded);
      t[r] = n;
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }
  return t;
}
f();
u();
c();
p();
m();
function Xe(e) {
  return e instanceof Date || Object.prototype.toString.call(e) === "[object Date]";
}
function yr(e) {
  return e.toString() !== "Invalid Date";
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var et = 9e15,
  De = 1e9,
  vn = "0123456789abcdef",
  br = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058",
  xr = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789",
  Tn = {
    precision: 20,
    rounding: 4,
    modulo: 1,
    toExpNeg: -7,
    toExpPos: 21,
    minE: -et,
    maxE: et,
    crypto: !1
  },
  ao,
  Pe,
  _ = !0,
  vr = "[DecimalError] ",
  ke = vr + "Invalid argument: ",
  lo = vr + "Precision limit exceeded",
  uo = vr + "crypto unavailable",
  co = "[object Decimal]",
  X = Math.floor,
  K = Math.pow,
  Ol = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
  kl = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
  Dl = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
  po = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
  pe = 1e7,
  D = 7,
  Ml = 9007199254740991,
  _l = br.length - 1,
  An = xr.length - 1,
  R = {
    toStringTag: co
  };
R.absoluteValue = R.abs = function () {
  var e = new this.constructor(this);
  return e.s < 0 && (e.s = 1), k(e);
};
R.ceil = function () {
  return k(new this.constructor(this), this.e + 1, 2);
};
R.clampedTo = R.clamp = function (e, t) {
  var r,
    n = this,
    i = n.constructor;
  if (e = new i(e), t = new i(t), !e.s || !t.s) return new i(NaN);
  if (e.gt(t)) throw Error(ke + t);
  return r = n.cmp(e), r < 0 ? e : n.cmp(t) > 0 ? t : new i(n);
};
R.comparedTo = R.cmp = function (e) {
  var t,
    r,
    n,
    i,
    o = this,
    s = o.d,
    a = (e = new o.constructor(e)).d,
    l = o.s,
    d = e.s;
  if (!s || !a) return !l || !d ? NaN : l !== d ? l : s === a ? 0 : !s ^ l < 0 ? 1 : -1;
  if (!s[0] || !a[0]) return s[0] ? l : a[0] ? -d : 0;
  if (l !== d) return l;
  if (o.e !== e.e) return o.e > e.e ^ l < 0 ? 1 : -1;
  for (n = s.length, i = a.length, t = 0, r = n < i ? n : i; t < r; ++t) if (s[t] !== a[t]) return s[t] > a[t] ^ l < 0 ? 1 : -1;
  return n === i ? 0 : n > i ^ l < 0 ? 1 : -1;
};
R.cosine = R.cos = function () {
  var e,
    t,
    r = this,
    n = r.constructor;
  return r.d ? r.d[0] ? (e = n.precision, t = n.rounding, n.precision = e + Math.max(r.e, r.sd()) + D, n.rounding = 1, r = Nl(n, yo(n, r)), n.precision = e, n.rounding = t, k(Pe == 2 || Pe == 3 ? r.neg() : r, e, t, !0)) : new n(1) : new n(NaN);
};
R.cubeRoot = R.cbrt = function () {
  var e,
    t,
    r,
    n,
    i,
    o,
    s,
    a,
    l,
    d,
    g = this,
    h = g.constructor;
  if (!g.isFinite() || g.isZero()) return new h(g);
  for (_ = !1, o = g.s * K(g.s * g, 1 / 3), !o || Math.abs(o) == 1 / 0 ? (r = z(g.d), e = g.e, (o = (e - r.length + 1) % 3) && (r += o == 1 || o == -2 ? "0" : "00"), o = K(r, 1 / 3), e = X((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2)), o == 1 / 0 ? r = "5e" + e : (r = o.toExponential(), r = r.slice(0, r.indexOf("e") + 1) + e), n = new h(r), n.s = g.s) : n = new h(o.toString()), s = (e = h.precision) + 3;;) if (a = n, l = a.times(a).times(a), d = l.plus(g), n = V(d.plus(g).times(a), d.plus(l), s + 2, 1), z(a.d).slice(0, s) === (r = z(n.d)).slice(0, s)) if (r = r.slice(s - 3, s + 1), r == "9999" || !i && r == "4999") {
    if (!i && (k(a, e + 1, 0), a.times(a).times(a).eq(g))) {
      n = a;
      break;
    }
    s += 4, i = 1;
  } else {
    (!+r || !+r.slice(1) && r.charAt(0) == "5") && (k(n, e + 1, 1), t = !n.times(n).times(n).eq(g));
    break;
  }
  return _ = !0, k(n, e, h.rounding, t);
};
R.decimalPlaces = R.dp = function () {
  var e,
    t = this.d,
    r = NaN;
  if (t) {
    if (e = t.length - 1, r = (e - X(this.e / D)) * D, e = t[e], e) for (; e % 10 == 0; e /= 10) r--;
    r < 0 && (r = 0);
  }
  return r;
};
R.dividedBy = R.div = function (e) {
  return V(this, new this.constructor(e));
};
R.dividedToIntegerBy = R.divToInt = function (e) {
  var t = this,
    r = t.constructor;
  return k(V(t, new r(e), 0, 1, 1), r.precision, r.rounding);
};
R.equals = R.eq = function (e) {
  return this.cmp(e) === 0;
};
R.floor = function () {
  return k(new this.constructor(this), this.e + 1, 3);
};
R.greaterThan = R.gt = function (e) {
  return this.cmp(e) > 0;
};
R.greaterThanOrEqualTo = R.gte = function (e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
R.hyperbolicCosine = R.cosh = function () {
  var e,
    t,
    r,
    n,
    i,
    o = this,
    s = o.constructor,
    a = new s(1);
  if (!o.isFinite()) return new s(o.s ? 1 / 0 : NaN);
  if (o.isZero()) return a;
  r = s.precision, n = s.rounding, s.precision = r + Math.max(o.e, o.sd()) + 4, s.rounding = 1, i = o.d.length, i < 32 ? (e = Math.ceil(i / 3), t = (1 / Ar(4, e)).toString()) : (e = 16, t = "2.3283064365386962890625e-10"), o = tt(s, 1, o.times(t), new s(1), !0);
  for (var l, d = e, g = new s(8); d--;) l = o.times(o), o = a.minus(l.times(g.minus(l.times(g))));
  return k(o, s.precision = r, s.rounding = n, !0);
};
R.hyperbolicSine = R.sinh = function () {
  var e,
    t,
    r,
    n,
    i = this,
    o = i.constructor;
  if (!i.isFinite() || i.isZero()) return new o(i);
  if (t = o.precision, r = o.rounding, o.precision = t + Math.max(i.e, i.sd()) + 4, o.rounding = 1, n = i.d.length, n < 3) i = tt(o, 2, i, i, !0);else {
    e = 1.4 * Math.sqrt(n), e = e > 16 ? 16 : e | 0, i = i.times(1 / Ar(5, e)), i = tt(o, 2, i, i, !0);
    for (var s, a = new o(5), l = new o(16), d = new o(20); e--;) s = i.times(i), i = i.times(a.plus(s.times(l.times(s).plus(d))));
  }
  return o.precision = t, o.rounding = r, k(i, t, r, !0);
};
R.hyperbolicTangent = R.tanh = function () {
  var e,
    t,
    r = this,
    n = r.constructor;
  return r.isFinite() ? r.isZero() ? new n(r) : (e = n.precision, t = n.rounding, n.precision = e + 7, n.rounding = 1, V(r.sinh(), r.cosh(), n.precision = e, n.rounding = t)) : new n(r.s);
};
R.inverseCosine = R.acos = function () {
  var e = this,
    t = e.constructor,
    r = e.abs().cmp(1),
    n = t.precision,
    i = t.rounding;
  return r !== -1 ? r === 0 ? e.isNeg() ? he(t, n, i) : new t(0) : new t(NaN) : e.isZero() ? he(t, n + 4, i).times(.5) : (t.precision = n + 6, t.rounding = 1, e = new t(1).minus(e).div(e.plus(1)).sqrt().atan(), t.precision = n, t.rounding = i, e.times(2));
};
R.inverseHyperbolicCosine = R.acosh = function () {
  var e,
    t,
    r = this,
    n = r.constructor;
  return r.lte(1) ? new n(r.eq(1) ? 0 : NaN) : r.isFinite() ? (e = n.precision, t = n.rounding, n.precision = e + Math.max(Math.abs(r.e), r.sd()) + 4, n.rounding = 1, _ = !1, r = r.times(r).minus(1).sqrt().plus(r), _ = !0, n.precision = e, n.rounding = t, r.ln()) : new n(r);
};
R.inverseHyperbolicSine = R.asinh = function () {
  var e,
    t,
    r = this,
    n = r.constructor;
  return !r.isFinite() || r.isZero() ? new n(r) : (e = n.precision, t = n.rounding, n.precision = e + 2 * Math.max(Math.abs(r.e), r.sd()) + 6, n.rounding = 1, _ = !1, r = r.times(r).plus(1).sqrt().plus(r), _ = !0, n.precision = e, n.rounding = t, r.ln());
};
R.inverseHyperbolicTangent = R.atanh = function () {
  var e,
    t,
    r,
    n,
    i = this,
    o = i.constructor;
  return i.isFinite() ? i.e >= 0 ? new o(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN) : (e = o.precision, t = o.rounding, n = i.sd(), Math.max(n, e) < 2 * -i.e - 1 ? k(new o(i), e, t, !0) : (o.precision = r = n - i.e, i = V(i.plus(1), new o(1).minus(i), r + e, 1), o.precision = e + 4, o.rounding = 1, i = i.ln(), o.precision = e, o.rounding = t, i.times(.5))) : new o(NaN);
};
R.inverseSine = R.asin = function () {
  var e,
    t,
    r,
    n,
    i = this,
    o = i.constructor;
  return i.isZero() ? new o(i) : (t = i.abs().cmp(1), r = o.precision, n = o.rounding, t !== -1 ? t === 0 ? (e = he(o, r + 4, n).times(.5), e.s = i.s, e) : new o(NaN) : (o.precision = r + 6, o.rounding = 1, i = i.div(new o(1).minus(i.times(i)).sqrt().plus(1)).atan(), o.precision = r, o.rounding = n, i.times(2)));
};
R.inverseTangent = R.atan = function () {
  var e,
    t,
    r,
    n,
    i,
    o,
    s,
    a,
    l,
    d = this,
    g = d.constructor,
    h = g.precision,
    T = g.rounding;
  if (d.isFinite()) {
    if (d.isZero()) return new g(d);
    if (d.abs().eq(1) && h + 4 <= An) return s = he(g, h + 4, T).times(.25), s.s = d.s, s;
  } else {
    if (!d.s) return new g(NaN);
    if (h + 4 <= An) return s = he(g, h + 4, T).times(.5), s.s = d.s, s;
  }
  for (g.precision = a = h + 10, g.rounding = 1, r = Math.min(28, a / D + 2 | 0), e = r; e; --e) d = d.div(d.times(d).plus(1).sqrt().plus(1));
  for (_ = !1, t = Math.ceil(a / D), n = 1, l = d.times(d), s = new g(d), i = d; e !== -1;) if (i = i.times(l), o = s.minus(i.div(n += 2)), i = i.times(l), s = o.plus(i.div(n += 2)), s.d[t] !== void 0) for (e = t; s.d[e] === o.d[e] && e--;);
  return r && (s = s.times(2 << r - 1)), _ = !0, k(s, g.precision = h, g.rounding = T, !0);
};
R.isFinite = function () {
  return !!this.d;
};
R.isInteger = R.isInt = function () {
  return !!this.d && X(this.e / D) > this.d.length - 2;
};
R.isNaN = function () {
  return !this.s;
};
R.isNegative = R.isNeg = function () {
  return this.s < 0;
};
R.isPositive = R.isPos = function () {
  return this.s > 0;
};
R.isZero = function () {
  return !!this.d && this.d[0] === 0;
};
R.lessThan = R.lt = function (e) {
  return this.cmp(e) < 0;
};
R.lessThanOrEqualTo = R.lte = function (e) {
  return this.cmp(e) < 1;
};
R.logarithm = R.log = function (e) {
  var t,
    r,
    n,
    i,
    o,
    s,
    a,
    l,
    d = this,
    g = d.constructor,
    h = g.precision,
    T = g.rounding,
    I = 5;
  if (e == null) e = new g(10), t = !0;else {
    if (e = new g(e), r = e.d, e.s < 0 || !r || !r[0] || e.eq(1)) return new g(NaN);
    t = e.eq(10);
  }
  if (r = d.d, d.s < 0 || !r || !r[0] || d.eq(1)) return new g(r && !r[0] ? -1 / 0 : d.s != 1 ? NaN : r ? 0 : 1 / 0);
  if (t) if (r.length > 1) o = !0;else {
    for (i = r[0]; i % 10 === 0;) i /= 10;
    o = i !== 1;
  }
  if (_ = !1, a = h + I, s = Oe(d, a), n = t ? Pr(g, a + 10) : Oe(e, a), l = V(s, n, a, 1), Rt(l.d, i = h, T)) do if (a += 10, s = Oe(d, a), n = t ? Pr(g, a + 10) : Oe(e, a), l = V(s, n, a, 1), !o) {
    +z(l.d).slice(i + 1, i + 15) + 1 == 1e14 && (l = k(l, h + 1, 0));
    break;
  } while (Rt(l.d, i += 10, T));
  return _ = !0, k(l, h, T);
};
R.minus = R.sub = function (e) {
  var t,
    r,
    n,
    i,
    o,
    s,
    a,
    l,
    d,
    g,
    h,
    T,
    I = this,
    S = I.constructor;
  if (e = new S(e), !I.d || !e.d) return !I.s || !e.s ? e = new S(NaN) : I.d ? e.s = -e.s : e = new S(e.d || I.s !== e.s ? I : NaN), e;
  if (I.s != e.s) return e.s = -e.s, I.plus(e);
  if (d = I.d, T = e.d, a = S.precision, l = S.rounding, !d[0] || !T[0]) {
    if (T[0]) e.s = -e.s;else if (d[0]) e = new S(I);else return new S(l === 3 ? -0 : 0);
    return _ ? k(e, a, l) : e;
  }
  if (r = X(e.e / D), g = X(I.e / D), d = d.slice(), o = g - r, o) {
    for (h = o < 0, h ? (t = d, o = -o, s = T.length) : (t = T, r = g, s = d.length), n = Math.max(Math.ceil(a / D), s) + 2, o > n && (o = n, t.length = 1), t.reverse(), n = o; n--;) t.push(0);
    t.reverse();
  } else {
    for (n = d.length, s = T.length, h = n < s, h && (s = n), n = 0; n < s; n++) if (d[n] != T[n]) {
      h = d[n] < T[n];
      break;
    }
    o = 0;
  }
  for (h && (t = d, d = T, T = t, e.s = -e.s), s = d.length, n = T.length - s; n > 0; --n) d[s++] = 0;
  for (n = T.length; n > o;) {
    if (d[--n] < T[n]) {
      for (i = n; i && d[--i] === 0;) d[i] = pe - 1;
      --d[i], d[n] += pe;
    }
    d[n] -= T[n];
  }
  for (; d[--s] === 0;) d.pop();
  for (; d[0] === 0; d.shift()) --r;
  return d[0] ? (e.d = d, e.e = Tr(d, r), _ ? k(e, a, l) : e) : new S(l === 3 ? -0 : 0);
};
R.modulo = R.mod = function (e) {
  var t,
    r = this,
    n = r.constructor;
  return e = new n(e), !r.d || !e.s || e.d && !e.d[0] ? new n(NaN) : !e.d || r.d && !r.d[0] ? k(new n(r), n.precision, n.rounding) : (_ = !1, n.modulo == 9 ? (t = V(r, e.abs(), 0, 3, 1), t.s *= e.s) : t = V(r, e, 0, n.modulo, 1), t = t.times(e), _ = !0, r.minus(t));
};
R.naturalExponential = R.exp = function () {
  return Rn(this);
};
R.naturalLogarithm = R.ln = function () {
  return Oe(this);
};
R.negated = R.neg = function () {
  var e = new this.constructor(this);
  return e.s = -e.s, k(e);
};
R.plus = R.add = function (e) {
  var t,
    r,
    n,
    i,
    o,
    s,
    a,
    l,
    d,
    g,
    h = this,
    T = h.constructor;
  if (e = new T(e), !h.d || !e.d) return !h.s || !e.s ? e = new T(NaN) : h.d || (e = new T(e.d || h.s === e.s ? h : NaN)), e;
  if (h.s != e.s) return e.s = -e.s, h.minus(e);
  if (d = h.d, g = e.d, a = T.precision, l = T.rounding, !d[0] || !g[0]) return g[0] || (e = new T(h)), _ ? k(e, a, l) : e;
  if (o = X(h.e / D), n = X(e.e / D), d = d.slice(), i = o - n, i) {
    for (i < 0 ? (r = d, i = -i, s = g.length) : (r = g, n = o, s = d.length), o = Math.ceil(a / D), s = o > s ? o + 1 : s + 1, i > s && (i = s, r.length = 1), r.reverse(); i--;) r.push(0);
    r.reverse();
  }
  for (s = d.length, i = g.length, s - i < 0 && (i = s, r = g, g = d, d = r), t = 0; i;) t = (d[--i] = d[i] + g[i] + t) / pe | 0, d[i] %= pe;
  for (t && (d.unshift(t), ++n), s = d.length; d[--s] == 0;) d.pop();
  return e.d = d, e.e = Tr(d, n), _ ? k(e, a, l) : e;
};
R.precision = R.sd = function (e) {
  var t,
    r = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(ke + e);
  return r.d ? (t = mo(r.d), e && r.e + 1 > t && (t = r.e + 1)) : t = NaN, t;
};
R.round = function () {
  var e = this,
    t = e.constructor;
  return k(new t(e), e.e + 1, t.rounding);
};
R.sine = R.sin = function () {
  var e,
    t,
    r = this,
    n = r.constructor;
  return r.isFinite() ? r.isZero() ? new n(r) : (e = n.precision, t = n.rounding, n.precision = e + Math.max(r.e, r.sd()) + D, n.rounding = 1, r = Ll(n, yo(n, r)), n.precision = e, n.rounding = t, k(Pe > 2 ? r.neg() : r, e, t, !0)) : new n(NaN);
};
R.squareRoot = R.sqrt = function () {
  var e,
    t,
    r,
    n,
    i,
    o,
    s = this,
    a = s.d,
    l = s.e,
    d = s.s,
    g = s.constructor;
  if (d !== 1 || !a || !a[0]) return new g(!d || d < 0 && (!a || a[0]) ? NaN : a ? s : 1 / 0);
  for (_ = !1, d = Math.sqrt(+s), d == 0 || d == 1 / 0 ? (t = z(a), (t.length + l) % 2 == 0 && (t += "0"), d = Math.sqrt(t), l = X((l + 1) / 2) - (l < 0 || l % 2), d == 1 / 0 ? t = "5e" + l : (t = d.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + l), n = new g(t)) : n = new g(d.toString()), r = (l = g.precision) + 3;;) if (o = n, n = o.plus(V(s, o, r + 2, 1)).times(.5), z(o.d).slice(0, r) === (t = z(n.d)).slice(0, r)) if (t = t.slice(r - 3, r + 1), t == "9999" || !i && t == "4999") {
    if (!i && (k(o, l + 1, 0), o.times(o).eq(s))) {
      n = o;
      break;
    }
    r += 4, i = 1;
  } else {
    (!+t || !+t.slice(1) && t.charAt(0) == "5") && (k(n, l + 1, 1), e = !n.times(n).eq(s));
    break;
  }
  return _ = !0, k(n, l, g.rounding, e);
};
R.tangent = R.tan = function () {
  var e,
    t,
    r = this,
    n = r.constructor;
  return r.isFinite() ? r.isZero() ? new n(r) : (e = n.precision, t = n.rounding, n.precision = e + 10, n.rounding = 1, r = r.sin(), r.s = 1, r = V(r, new n(1).minus(r.times(r)).sqrt(), e + 10, 0), n.precision = e, n.rounding = t, k(Pe == 2 || Pe == 4 ? r.neg() : r, e, t, !0)) : new n(NaN);
};
R.times = R.mul = function (e) {
  var t,
    r,
    n,
    i,
    o,
    s,
    a,
    l,
    d,
    g = this,
    h = g.constructor,
    T = g.d,
    I = (e = new h(e)).d;
  if (e.s *= g.s, !T || !T[0] || !I || !I[0]) return new h(!e.s || T && !T[0] && !I || I && !I[0] && !T ? NaN : !T || !I ? e.s / 0 : e.s * 0);
  for (r = X(g.e / D) + X(e.e / D), l = T.length, d = I.length, l < d && (o = T, T = I, I = o, s = l, l = d, d = s), o = [], s = l + d, n = s; n--;) o.push(0);
  for (n = d; --n >= 0;) {
    for (t = 0, i = l + n; i > n;) a = o[i] + I[n] * T[i - n - 1] + t, o[i--] = a % pe | 0, t = a / pe | 0;
    o[i] = (o[i] + t) % pe | 0;
  }
  for (; !o[--s];) o.pop();
  return t ? ++r : o.shift(), e.d = o, e.e = Tr(o, r), _ ? k(e, h.precision, h.rounding) : e;
};
R.toBinary = function (e, t) {
  return Cn(this, 2, e, t);
};
R.toDecimalPlaces = R.toDP = function (e, t) {
  var r = this,
    n = r.constructor;
  return r = new n(r), e === void 0 ? r : (ne(e, 0, De), t === void 0 ? t = n.rounding : ne(t, 0, 8), k(r, e + r.e + 1, t));
};
R.toExponential = function (e, t) {
  var r,
    n = this,
    i = n.constructor;
  return e === void 0 ? r = ye(n, !0) : (ne(e, 0, De), t === void 0 ? t = i.rounding : ne(t, 0, 8), n = k(new i(n), e + 1, t), r = ye(n, !0, e + 1)), n.isNeg() && !n.isZero() ? "-" + r : r;
};
R.toFixed = function (e, t) {
  var r,
    n,
    i = this,
    o = i.constructor;
  return e === void 0 ? r = ye(i) : (ne(e, 0, De), t === void 0 ? t = o.rounding : ne(t, 0, 8), n = k(new o(i), e + i.e + 1, t), r = ye(n, !1, e + n.e + 1)), i.isNeg() && !i.isZero() ? "-" + r : r;
};
R.toFraction = function (e) {
  var t,
    r,
    n,
    i,
    o,
    s,
    a,
    l,
    d,
    g,
    h,
    T,
    I = this,
    S = I.d,
    C = I.constructor;
  if (!S) return new C(I);
  if (d = r = new C(1), n = l = new C(0), t = new C(n), o = t.e = mo(S) - I.e - 1, s = o % D, t.d[0] = K(10, s < 0 ? D + s : s), e == null) e = o > 0 ? t : d;else {
    if (a = new C(e), !a.isInt() || a.lt(d)) throw Error(ke + a);
    e = a.gt(t) ? o > 0 ? t : d : a;
  }
  for (_ = !1, a = new C(z(S)), g = C.precision, C.precision = o = S.length * D * 2; h = V(a, t, 0, 1, 1), i = r.plus(h.times(n)), i.cmp(e) != 1;) r = n, n = i, i = d, d = l.plus(h.times(i)), l = i, i = t, t = a.minus(h.times(i)), a = i;
  return i = V(e.minus(r), n, 0, 1, 1), l = l.plus(i.times(d)), r = r.plus(i.times(n)), l.s = d.s = I.s, T = V(d, n, o, 1).minus(I).abs().cmp(V(l, r, o, 1).minus(I).abs()) < 1 ? [d, n] : [l, r], C.precision = g, _ = !0, T;
};
R.toHexadecimal = R.toHex = function (e, t) {
  return Cn(this, 16, e, t);
};
R.toNearest = function (e, t) {
  var r = this,
    n = r.constructor;
  if (r = new n(r), e == null) {
    if (!r.d) return r;
    e = new n(1), t = n.rounding;
  } else {
    if (e = new n(e), t === void 0 ? t = n.rounding : ne(t, 0, 8), !r.d) return e.s ? r : e;
    if (!e.d) return e.s && (e.s = r.s), e;
  }
  return e.d[0] ? (_ = !1, r = V(r, e, 0, t, 1).times(e), _ = !0, k(r)) : (e.s = r.s, r = e), r;
};
R.toNumber = function () {
  return +this;
};
R.toOctal = function (e, t) {
  return Cn(this, 8, e, t);
};
R.toPower = R.pow = function (e) {
  var t,
    r,
    n,
    i,
    o,
    s,
    a = this,
    l = a.constructor,
    d = +(e = new l(e));
  if (!a.d || !e.d || !a.d[0] || !e.d[0]) return new l(K(+a, d));
  if (a = new l(a), a.eq(1)) return a;
  if (n = l.precision, o = l.rounding, e.eq(1)) return k(a, n, o);
  if (t = X(e.e / D), t >= e.d.length - 1 && (r = d < 0 ? -d : d) <= Ml) return i = fo(l, a, r, n), e.s < 0 ? new l(1).div(i) : k(i, n, o);
  if (s = a.s, s < 0) {
    if (t < e.d.length - 1) return new l(NaN);
    if ((e.d[t] & 1) == 0 && (s = 1), a.e == 0 && a.d[0] == 1 && a.d.length == 1) return a.s = s, a;
  }
  return r = K(+a, d), t = r == 0 || !isFinite(r) ? X(d * (Math.log("0." + z(a.d)) / Math.LN10 + a.e + 1)) : new l(r + "").e, t > l.maxE + 1 || t < l.minE - 1 ? new l(t > 0 ? s / 0 : 0) : (_ = !1, l.rounding = a.s = 1, r = Math.min(12, (t + "").length), i = Rn(e.times(Oe(a, n + r)), n), i.d && (i = k(i, n + 5, 1), Rt(i.d, n, o) && (t = n + 10, i = k(Rn(e.times(Oe(a, t + r)), t), t + 5, 1), +z(i.d).slice(n + 1, n + 15) + 1 == 1e14 && (i = k(i, n + 1, 0)))), i.s = s, _ = !0, l.rounding = o, k(i, n, o));
};
R.toPrecision = function (e, t) {
  var r,
    n = this,
    i = n.constructor;
  return e === void 0 ? r = ye(n, n.e <= i.toExpNeg || n.e >= i.toExpPos) : (ne(e, 1, De), t === void 0 ? t = i.rounding : ne(t, 0, 8), n = k(new i(n), e, t), r = ye(n, e <= n.e || n.e <= i.toExpNeg, e)), n.isNeg() && !n.isZero() ? "-" + r : r;
};
R.toSignificantDigits = R.toSD = function (e, t) {
  var r = this,
    n = r.constructor;
  return e === void 0 ? (e = n.precision, t = n.rounding) : (ne(e, 1, De), t === void 0 ? t = n.rounding : ne(t, 0, 8)), k(new n(r), e, t);
};
R.toString = function () {
  var e = this,
    t = e.constructor,
    r = ye(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() && !e.isZero() ? "-" + r : r;
};
R.truncated = R.trunc = function () {
  return k(new this.constructor(this), this.e + 1, 1);
};
R.valueOf = R.toJSON = function () {
  var e = this,
    t = e.constructor,
    r = ye(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  return e.isNeg() ? "-" + r : r;
};
function z(e) {
  var t,
    r,
    n,
    i = e.length - 1,
    o = "",
    s = e[0];
  if (i > 0) {
    for (o += s, t = 1; t < i; t++) n = e[t] + "", r = D - n.length, r && (o += Ie(r)), o += n;
    s = e[t], n = s + "", r = D - n.length, r && (o += Ie(r));
  } else if (s === 0) return "0";
  for (; s % 10 === 0;) s /= 10;
  return o + s;
}
function ne(e, t, r) {
  if (e !== ~~e || e < t || e > r) throw Error(ke + e);
}
function Rt(e, t, r, n) {
  var i, o, s, a;
  for (o = e[0]; o >= 10; o /= 10) --t;
  return --t < 0 ? (t += D, i = 0) : (i = Math.ceil((t + 1) / D), t %= D), o = K(10, D - t), a = e[i] % o | 0, n == null ? t < 3 ? (t == 0 ? a = a / 100 | 0 : t == 1 && (a = a / 10 | 0), s = r < 4 && a == 99999 || r > 3 && a == 49999 || a == 5e4 || a == 0) : s = (r < 4 && a + 1 == o || r > 3 && a + 1 == o / 2) && (e[i + 1] / o / 100 | 0) == K(10, t - 2) - 1 || (a == o / 2 || a == 0) && (e[i + 1] / o / 100 | 0) == 0 : t < 4 ? (t == 0 ? a = a / 1e3 | 0 : t == 1 ? a = a / 100 | 0 : t == 2 && (a = a / 10 | 0), s = (n || r < 4) && a == 9999 || !n && r > 3 && a == 4999) : s = ((n || r < 4) && a + 1 == o || !n && r > 3 && a + 1 == o / 2) && (e[i + 1] / o / 1e3 | 0) == K(10, t - 3) - 1, s;
}
function wr(e, t, r) {
  for (var n, i = [0], o, s = 0, a = e.length; s < a;) {
    for (o = i.length; o--;) i[o] *= t;
    for (i[0] += vn.indexOf(e.charAt(s++)), n = 0; n < i.length; n++) i[n] > r - 1 && (i[n + 1] === void 0 && (i[n + 1] = 0), i[n + 1] += i[n] / r | 0, i[n] %= r);
  }
  return i.reverse();
}
function Nl(e, t) {
  var r, n, i;
  if (t.isZero()) return t;
  n = t.d.length, n < 32 ? (r = Math.ceil(n / 3), i = (1 / Ar(4, r)).toString()) : (r = 16, i = "2.3283064365386962890625e-10"), e.precision += r, t = tt(e, 1, t.times(i), new e(1));
  for (var o = r; o--;) {
    var s = t.times(t);
    t = s.times(s).minus(s).times(8).plus(1);
  }
  return e.precision -= r, t;
}
var V = function () {
  function e(n, i, o) {
    var s,
      a = 0,
      l = n.length;
    for (n = n.slice(); l--;) s = n[l] * i + a, n[l] = s % o | 0, a = s / o | 0;
    return a && n.unshift(a), n;
  }
  function t(n, i, o, s) {
    var a, l;
    if (o != s) l = o > s ? 1 : -1;else for (a = l = 0; a < o; a++) if (n[a] != i[a]) {
      l = n[a] > i[a] ? 1 : -1;
      break;
    }
    return l;
  }
  function r(n, i, o, s) {
    for (var a = 0; o--;) n[o] -= a, a = n[o] < i[o] ? 1 : 0, n[o] = a * s + n[o] - i[o];
    for (; !n[0] && n.length > 1;) n.shift();
  }
  return function (n, i, o, s, a, l) {
    var d,
      g,
      h,
      T,
      I,
      S,
      C,
      M,
      F,
      B,
      O,
      L,
      oe,
      J,
      Xr,
      rr,
      bt,
      en,
      ce,
      nr,
      ir = n.constructor,
      tn = n.s == i.s ? 1 : -1,
      Y = n.d,
      $ = i.d;
    if (!Y || !Y[0] || !$ || !$[0]) return new ir(!n.s || !i.s || (Y ? $ && Y[0] == $[0] : !$) ? NaN : Y && Y[0] == 0 || !$ ? tn * 0 : tn / 0);
    for (l ? (I = 1, g = n.e - i.e) : (l = pe, I = D, g = X(n.e / I) - X(i.e / I)), ce = $.length, bt = Y.length, F = new ir(tn), B = F.d = [], h = 0; $[h] == (Y[h] || 0); h++);
    if ($[h] > (Y[h] || 0) && g--, o == null ? (J = o = ir.precision, s = ir.rounding) : a ? J = o + (n.e - i.e) + 1 : J = o, J < 0) B.push(1), S = !0;else {
      if (J = J / I + 2 | 0, h = 0, ce == 1) {
        for (T = 0, $ = $[0], J++; (h < bt || T) && J--; h++) Xr = T * l + (Y[h] || 0), B[h] = Xr / $ | 0, T = Xr % $ | 0;
        S = T || h < bt;
      } else {
        for (T = l / ($[0] + 1) | 0, T > 1 && ($ = e($, T, l), Y = e(Y, T, l), ce = $.length, bt = Y.length), rr = ce, O = Y.slice(0, ce), L = O.length; L < ce;) O[L++] = 0;
        nr = $.slice(), nr.unshift(0), en = $[0], $[1] >= l / 2 && ++en;
        do T = 0, d = t($, O, ce, L), d < 0 ? (oe = O[0], ce != L && (oe = oe * l + (O[1] || 0)), T = oe / en | 0, T > 1 ? (T >= l && (T = l - 1), C = e($, T, l), M = C.length, L = O.length, d = t(C, O, M, L), d == 1 && (T--, r(C, ce < M ? nr : $, M, l))) : (T == 0 && (d = T = 1), C = $.slice()), M = C.length, M < L && C.unshift(0), r(O, C, L, l), d == -1 && (L = O.length, d = t($, O, ce, L), d < 1 && (T++, r(O, ce < L ? nr : $, L, l))), L = O.length) : d === 0 && (T++, O = [0]), B[h++] = T, d && O[0] ? O[L++] = Y[rr] || 0 : (O = [Y[rr]], L = 1); while ((rr++ < bt || O[0] !== void 0) && J--);
        S = O[0] !== void 0;
      }
      B[0] || B.shift();
    }
    if (I == 1) F.e = g, ao = S;else {
      for (h = 1, T = B[0]; T >= 10; T /= 10) h++;
      F.e = h + g * I - 1, k(F, a ? o + F.e + 1 : o, s, S);
    }
    return F;
  };
}();
function k(e, t, r, n) {
  var i,
    o,
    s,
    a,
    l,
    d,
    g,
    h,
    T,
    I = e.constructor;
  e: if (t != null) {
    if (h = e.d, !h) return e;
    for (i = 1, a = h[0]; a >= 10; a /= 10) i++;
    if (o = t - i, o < 0) o += D, s = t, g = h[T = 0], l = g / K(10, i - s - 1) % 10 | 0;else if (T = Math.ceil((o + 1) / D), a = h.length, T >= a) {
      if (n) {
        for (; a++ <= T;) h.push(0);
        g = l = 0, i = 1, o %= D, s = o - D + 1;
      } else break e;
    } else {
      for (g = a = h[T], i = 1; a >= 10; a /= 10) i++;
      o %= D, s = o - D + i, l = s < 0 ? 0 : g / K(10, i - s - 1) % 10 | 0;
    }
    if (n = n || t < 0 || h[T + 1] !== void 0 || (s < 0 ? g : g % K(10, i - s - 1)), d = r < 4 ? (l || n) && (r == 0 || r == (e.s < 0 ? 3 : 2)) : l > 5 || l == 5 && (r == 4 || n || r == 6 && (o > 0 ? s > 0 ? g / K(10, i - s) : 0 : h[T - 1]) % 10 & 1 || r == (e.s < 0 ? 8 : 7)), t < 1 || !h[0]) return h.length = 0, d ? (t -= e.e + 1, h[0] = K(10, (D - t % D) % D), e.e = -t || 0) : h[0] = e.e = 0, e;
    if (o == 0 ? (h.length = T, a = 1, T--) : (h.length = T + 1, a = K(10, D - o), h[T] = s > 0 ? (g / K(10, i - s) % K(10, s) | 0) * a : 0), d) for (;;) if (T == 0) {
      for (o = 1, s = h[0]; s >= 10; s /= 10) o++;
      for (s = h[0] += a, a = 1; s >= 10; s /= 10) a++;
      o != a && (e.e++, h[0] == pe && (h[0] = 1));
      break;
    } else {
      if (h[T] += a, h[T] != pe) break;
      h[T--] = 0, a = 1;
    }
    for (o = h.length; h[--o] === 0;) h.pop();
  }
  return _ && (e.e > I.maxE ? (e.d = null, e.e = NaN) : e.e < I.minE && (e.e = 0, e.d = [0])), e;
}
function ye(e, t, r) {
  if (!e.isFinite()) return ho(e);
  var n,
    i = e.e,
    o = z(e.d),
    s = o.length;
  return t ? (r && (n = r - s) > 0 ? o = o.charAt(0) + "." + o.slice(1) + Ie(n) : s > 1 && (o = o.charAt(0) + "." + o.slice(1)), o = o + (e.e < 0 ? "e" : "e+") + e.e) : i < 0 ? (o = "0." + Ie(-i - 1) + o, r && (n = r - s) > 0 && (o += Ie(n))) : i >= s ? (o += Ie(i + 1 - s), r && (n = r - i - 1) > 0 && (o = o + "." + Ie(n))) : ((n = i + 1) < s && (o = o.slice(0, n) + "." + o.slice(n)), r && (n = r - s) > 0 && (i + 1 === s && (o += "."), o += Ie(n))), o;
}
function Tr(e, t) {
  var r = e[0];
  for (t *= D; r >= 10; r /= 10) t++;
  return t;
}
function Pr(e, t, r) {
  if (t > _l) throw _ = !0, r && (e.precision = r), Error(lo);
  return k(new e(br), t, 1, !0);
}
function he(e, t, r) {
  if (t > An) throw Error(lo);
  return k(new e(xr), t, r, !0);
}
function mo(e) {
  var t = e.length - 1,
    r = t * D + 1;
  if (t = e[t], t) {
    for (; t % 10 == 0; t /= 10) r--;
    for (t = e[0]; t >= 10; t /= 10) r++;
  }
  return r;
}
function Ie(e) {
  for (var t = ""; e--;) t += "0";
  return t;
}
function fo(e, t, r, n) {
  var i,
    o = new e(1),
    s = Math.ceil(n / D + 4);
  for (_ = !1;;) {
    if (r % 2 && (o = o.times(t), oo(o.d, s) && (i = !0)), r = X(r / 2), r === 0) {
      r = o.d.length - 1, i && o.d[r] === 0 && ++o.d[r];
      break;
    }
    t = t.times(t), oo(t.d, s);
  }
  return _ = !0, o;
}
function io(e) {
  return e.d[e.d.length - 1] & 1;
}
function go(e, t, r) {
  for (var n, i, o = new e(t[0]), s = 0; ++s < t.length;) {
    if (i = new e(t[s]), !i.s) {
      o = i;
      break;
    }
    n = o.cmp(i), (n === r || n === 0 && o.s === r) && (o = i);
  }
  return o;
}
function Rn(e, t) {
  var r,
    n,
    i,
    o,
    s,
    a,
    l,
    d = 0,
    g = 0,
    h = 0,
    T = e.constructor,
    I = T.rounding,
    S = T.precision;
  if (!e.d || !e.d[0] || e.e > 17) return new T(e.d ? e.d[0] ? e.s < 0 ? 0 : 1 / 0 : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  for (t == null ? (_ = !1, l = S) : l = t, a = new T(.03125); e.e > -2;) e = e.times(a), h += 5;
  for (n = Math.log(K(2, h)) / Math.LN10 * 2 + 5 | 0, l += n, r = o = s = new T(1), T.precision = l;;) {
    if (o = k(o.times(e), l, 1), r = r.times(++g), a = s.plus(V(o, r, l, 1)), z(a.d).slice(0, l) === z(s.d).slice(0, l)) {
      for (i = h; i--;) s = k(s.times(s), l, 1);
      if (t == null) {
        if (d < 3 && Rt(s.d, l - n, I, d)) T.precision = l += 10, r = o = a = new T(1), g = 0, d++;else return k(s, T.precision = S, I, _ = !0);
      } else return T.precision = S, s;
    }
    s = a;
  }
}
function Oe(e, t) {
  var r,
    n,
    i,
    o,
    s,
    a,
    l,
    d,
    g,
    h,
    T,
    I = 1,
    S = 10,
    C = e,
    M = C.d,
    F = C.constructor,
    B = F.rounding,
    O = F.precision;
  if (C.s < 0 || !M || !M[0] || !C.e && M[0] == 1 && M.length == 1) return new F(M && !M[0] ? -1 / 0 : C.s != 1 ? NaN : M ? 0 : C);
  if (t == null ? (_ = !1, g = O) : g = t, F.precision = g += S, r = z(M), n = r.charAt(0), Math.abs(o = C.e) < 15e14) {
    for (; n < 7 && n != 1 || n == 1 && r.charAt(1) > 3;) C = C.times(e), r = z(C.d), n = r.charAt(0), I++;
    o = C.e, n > 1 ? (C = new F("0." + r), o++) : C = new F(n + "." + r.slice(1));
  } else return d = Pr(F, g + 2, O).times(o + ""), C = Oe(new F(n + "." + r.slice(1)), g - S).plus(d), F.precision = O, t == null ? k(C, O, B, _ = !0) : C;
  for (h = C, l = s = C = V(C.minus(1), C.plus(1), g, 1), T = k(C.times(C), g, 1), i = 3;;) {
    if (s = k(s.times(T), g, 1), d = l.plus(V(s, new F(i), g, 1)), z(d.d).slice(0, g) === z(l.d).slice(0, g)) if (l = l.times(2), o !== 0 && (l = l.plus(Pr(F, g + 2, O).times(o + ""))), l = V(l, new F(I), g, 1), t == null) {
      if (Rt(l.d, g - S, B, a)) F.precision = g += S, d = s = C = V(h.minus(1), h.plus(1), g, 1), T = k(C.times(C), g, 1), i = a = 1;else return k(l, F.precision = O, B, _ = !0);
    } else return F.precision = O, l;
    l = d, i += 2;
  }
}
function ho(e) {
  return String(e.s * e.s / 0);
}
function Er(e, t) {
  var r, n, i;
  for ((r = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (n = t.search(/e/i)) > 0 ? (r < 0 && (r = n), r += +t.slice(n + 1), t = t.substring(0, n)) : r < 0 && (r = t.length), n = 0; t.charCodeAt(n) === 48; n++);
  for (i = t.length; t.charCodeAt(i - 1) === 48; --i);
  if (t = t.slice(n, i), t) {
    if (i -= n, e.e = r = r - n - 1, e.d = [], n = (r + 1) % D, r < 0 && (n += D), n < i) {
      for (n && e.d.push(+t.slice(0, n)), i -= D; n < i;) e.d.push(+t.slice(n, n += D));
      t = t.slice(n), n = D - t.length;
    } else n -= i;
    for (; n--;) t += "0";
    e.d.push(+t), _ && (e.e > e.constructor.maxE ? (e.d = null, e.e = NaN) : e.e < e.constructor.minE && (e.e = 0, e.d = [0]));
  } else e.e = 0, e.d = [0];
  return e;
}
function Fl(e, t) {
  var r, n, i, o, s, a, l, d, g;
  if (t.indexOf("_") > -1) {
    if (t = t.replace(/(\d)_(?=\d)/g, "$1"), po.test(t)) return Er(e, t);
  } else if (t === "Infinity" || t === "NaN") return +t || (e.s = NaN), e.e = NaN, e.d = null, e;
  if (kl.test(t)) r = 16, t = t.toLowerCase();else if (Ol.test(t)) r = 2;else if (Dl.test(t)) r = 8;else throw Error(ke + t);
  for (o = t.search(/p/i), o > 0 ? (l = +t.slice(o + 1), t = t.substring(2, o)) : t = t.slice(2), o = t.indexOf("."), s = o >= 0, n = e.constructor, s && (t = t.replace(".", ""), a = t.length, o = a - o, i = fo(n, new n(r), o, o * 2)), d = wr(t, r, pe), g = d.length - 1, o = g; d[o] === 0; --o) d.pop();
  return o < 0 ? new n(e.s * 0) : (e.e = Tr(d, g), e.d = d, _ = !1, s && (e = V(e, i, a * 4)), l && (e = e.times(Math.abs(l) < 54 ? K(2, l) : ve.pow(2, l))), _ = !0, e);
}
function Ll(e, t) {
  var r,
    n = t.d.length;
  if (n < 3) return t.isZero() ? t : tt(e, 2, t, t);
  r = 1.4 * Math.sqrt(n), r = r > 16 ? 16 : r | 0, t = t.times(1 / Ar(5, r)), t = tt(e, 2, t, t);
  for (var i, o = new e(5), s = new e(16), a = new e(20); r--;) i = t.times(t), t = t.times(o.plus(i.times(s.times(i).minus(a))));
  return t;
}
function tt(e, t, r, n, i) {
  var o,
    s,
    a,
    l,
    d = 1,
    g = e.precision,
    h = Math.ceil(g / D);
  for (_ = !1, l = r.times(r), a = new e(n);;) {
    if (s = V(a.times(l), new e(t++ * t++), g, 1), a = i ? n.plus(s) : n.minus(s), n = V(s.times(l), new e(t++ * t++), g, 1), s = a.plus(n), s.d[h] !== void 0) {
      for (o = h; s.d[o] === a.d[o] && o--;);
      if (o == -1) break;
    }
    o = a, a = n, n = s, s = o, d++;
  }
  return _ = !0, s.d.length = h + 1, s;
}
function Ar(e, t) {
  for (var r = e; --t;) r *= e;
  return r;
}
function yo(e, t) {
  var r,
    n = t.s < 0,
    i = he(e, e.precision, 1),
    o = i.times(.5);
  if (t = t.abs(), t.lte(o)) return Pe = n ? 4 : 1, t;
  if (r = t.divToInt(i), r.isZero()) Pe = n ? 3 : 2;else {
    if (t = t.minus(r.times(i)), t.lte(o)) return Pe = io(r) ? n ? 2 : 3 : n ? 4 : 1, t;
    Pe = io(r) ? n ? 1 : 4 : n ? 3 : 2;
  }
  return t.minus(i).abs();
}
function Cn(e, t, r, n) {
  var i,
    o,
    s,
    a,
    l,
    d,
    g,
    h,
    T,
    I = e.constructor,
    S = r !== void 0;
  if (S ? (ne(r, 1, De), n === void 0 ? n = I.rounding : ne(n, 0, 8)) : (r = I.precision, n = I.rounding), !e.isFinite()) g = ho(e);else {
    for (g = ye(e), s = g.indexOf("."), S ? (i = 2, t == 16 ? r = r * 4 - 3 : t == 8 && (r = r * 3 - 2)) : i = t, s >= 0 && (g = g.replace(".", ""), T = new I(1), T.e = g.length - s, T.d = wr(ye(T), 10, i), T.e = T.d.length), h = wr(g, 10, i), o = l = h.length; h[--l] == 0;) h.pop();
    if (!h[0]) g = S ? "0p+0" : "0";else {
      if (s < 0 ? o-- : (e = new I(e), e.d = h, e.e = o, e = V(e, T, r, n, 0, i), h = e.d, o = e.e, d = ao), s = h[r], a = i / 2, d = d || h[r + 1] !== void 0, d = n < 4 ? (s !== void 0 || d) && (n === 0 || n === (e.s < 0 ? 3 : 2)) : s > a || s === a && (n === 4 || d || n === 6 && h[r - 1] & 1 || n === (e.s < 0 ? 8 : 7)), h.length = r, d) for (; ++h[--r] > i - 1;) h[r] = 0, r || (++o, h.unshift(1));
      for (l = h.length; !h[l - 1]; --l);
      for (s = 0, g = ""; s < l; s++) g += vn.charAt(h[s]);
      if (S) {
        if (l > 1) if (t == 16 || t == 8) {
          for (s = t == 16 ? 4 : 3, --l; l % s; l++) g += "0";
          for (h = wr(g, i, t), l = h.length; !h[l - 1]; --l);
          for (s = 1, g = "1."; s < l; s++) g += vn.charAt(h[s]);
        } else g = g.charAt(0) + "." + g.slice(1);
        g = g + (o < 0 ? "p" : "p+") + o;
      } else if (o < 0) {
        for (; ++o;) g = "0" + g;
        g = "0." + g;
      } else if (++o > l) for (o -= l; o--;) g += "0";else o < l && (g = g.slice(0, o) + "." + g.slice(o));
    }
    g = (t == 16 ? "0x" : t == 2 ? "0b" : t == 8 ? "0o" : "") + g;
  }
  return e.s < 0 ? "-" + g : g;
}
function oo(e, t) {
  if (e.length > t) return e.length = t, !0;
}
function Ul(e) {
  return new this(e).abs();
}
function Bl(e) {
  return new this(e).acos();
}
function ql(e) {
  return new this(e).acosh();
}
function Vl(e, t) {
  return new this(e).plus(t);
}
function $l(e) {
  return new this(e).asin();
}
function jl(e) {
  return new this(e).asinh();
}
function Gl(e) {
  return new this(e).atan();
}
function Jl(e) {
  return new this(e).atanh();
}
function Ql(e, t) {
  e = new this(e), t = new this(t);
  var r,
    n = this.precision,
    i = this.rounding,
    o = n + 4;
  return !e.s || !t.s ? r = new this(NaN) : !e.d && !t.d ? (r = he(this, o, 1).times(t.s > 0 ? .25 : .75), r.s = e.s) : !t.d || e.isZero() ? (r = t.s < 0 ? he(this, n, i) : new this(0), r.s = e.s) : !e.d || t.isZero() ? (r = he(this, o, 1).times(.5), r.s = e.s) : t.s < 0 ? (this.precision = o, this.rounding = 1, r = this.atan(V(e, t, o, 1)), t = he(this, o, 1), this.precision = n, this.rounding = i, r = e.s < 0 ? r.minus(t) : r.plus(t)) : r = this.atan(V(e, t, o, 1)), r;
}
function Kl(e) {
  return new this(e).cbrt();
}
function Wl(e) {
  return k(e = new this(e), e.e + 1, 2);
}
function Hl(e, t, r) {
  return new this(e).clamp(t, r);
}
function zl(e) {
  if (!e || _typeof(e) != "object") throw Error(vr + "Object expected");
  var t,
    r,
    n,
    i = e.defaults === !0,
    o = ["precision", 1, De, "rounding", 0, 8, "toExpNeg", -et, 0, "toExpPos", 0, et, "maxE", 0, et, "minE", -et, 0, "modulo", 0, 9];
  for (t = 0; t < o.length; t += 3) if (r = o[t], i && (this[r] = Tn[r]), (n = e[r]) !== void 0) if (X(n) === n && n >= o[t + 1] && n <= o[t + 2]) this[r] = n;else throw Error(ke + r + ": " + n);
  if (r = "crypto", i && (this[r] = Tn[r]), (n = e[r]) !== void 0) if (n === !0 || n === !1 || n === 0 || n === 1) {
    if (n) {
      if ((typeof crypto === "undefined" ? "undefined" : _typeof(crypto)) < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[r] = !0;else throw Error(uo);
    } else this[r] = !1;
  } else throw Error(ke + r + ": " + n);
  return this;
}
function Yl(e) {
  return new this(e).cos();
}
function Zl(e) {
  return new this(e).cosh();
}
function wo(e) {
  var t, r, n;
  function i(o) {
    var s,
      a,
      l,
      d = this;
    if (!(d instanceof i)) return new i(o);
    if (d.constructor = i, so(o)) {
      d.s = o.s, _ ? !o.d || o.e > i.maxE ? (d.e = NaN, d.d = null) : o.e < i.minE ? (d.e = 0, d.d = [0]) : (d.e = o.e, d.d = o.d.slice()) : (d.e = o.e, d.d = o.d ? o.d.slice() : o.d);
      return;
    }
    if (l = _typeof(o), l === "number") {
      if (o === 0) {
        d.s = 1 / o < 0 ? -1 : 1, d.e = 0, d.d = [0];
        return;
      }
      if (o < 0 ? (o = -o, d.s = -1) : d.s = 1, o === ~~o && o < 1e7) {
        for (s = 0, a = o; a >= 10; a /= 10) s++;
        _ ? s > i.maxE ? (d.e = NaN, d.d = null) : s < i.minE ? (d.e = 0, d.d = [0]) : (d.e = s, d.d = [o]) : (d.e = s, d.d = [o]);
        return;
      }
      if (o * 0 !== 0) {
        o || (d.s = NaN), d.e = NaN, d.d = null;
        return;
      }
      return Er(d, o.toString());
    }
    if (l === "string") return (a = o.charCodeAt(0)) === 45 ? (o = o.slice(1), d.s = -1) : (a === 43 && (o = o.slice(1)), d.s = 1), po.test(o) ? Er(d, o) : Fl(d, o);
    if (l === "bigint") return o < 0 ? (o = -o, d.s = -1) : d.s = 1, Er(d, o.toString());
    throw Error(ke + o);
  }
  if (i.prototype = R, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.EUCLID = 9, i.config = i.set = zl, i.clone = wo, i.isDecimal = so, i.abs = Ul, i.acos = Bl, i.acosh = ql, i.add = Vl, i.asin = $l, i.asinh = jl, i.atan = Gl, i.atanh = Jl, i.atan2 = Ql, i.cbrt = Kl, i.ceil = Wl, i.clamp = Hl, i.cos = Yl, i.cosh = Zl, i.div = Xl, i.exp = eu, i.floor = tu, i.hypot = ru, i.ln = nu, i.log = iu, i.log10 = su, i.log2 = ou, i.max = au, i.min = lu, i.mod = uu, i.mul = cu, i.pow = pu, i.random = mu, i.round = fu, i.sign = du, i.sin = gu, i.sinh = hu, i.sqrt = yu, i.sub = wu, i.sum = Eu, i.tan = bu, i.tanh = xu, i.trunc = Pu, e === void 0 && (e = {}), e && e.defaults !== !0) for (n = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], t = 0; t < n.length;) e.hasOwnProperty(r = n[t++]) || (e[r] = this[r]);
  return i.config(e), i;
}
function Xl(e, t) {
  return new this(e).div(t);
}
function eu(e) {
  return new this(e).exp();
}
function tu(e) {
  return k(e = new this(e), e.e + 1, 3);
}
function ru() {
  var e,
    t,
    r = new this(0);
  for (_ = !1, e = 0; e < arguments.length;) if (t = new this(arguments[e++]), t.d) r.d && (r = r.plus(t.times(t)));else {
    if (t.s) return _ = !0, new this(1 / 0);
    r = t;
  }
  return _ = !0, r.sqrt();
}
function so(e) {
  return e instanceof ve || e && e.toStringTag === co || !1;
}
function nu(e) {
  return new this(e).ln();
}
function iu(e, t) {
  return new this(e).log(t);
}
function ou(e) {
  return new this(e).log(2);
}
function su(e) {
  return new this(e).log(10);
}
function au() {
  return go(this, arguments, -1);
}
function lu() {
  return go(this, arguments, 1);
}
function uu(e, t) {
  return new this(e).mod(t);
}
function cu(e, t) {
  return new this(e).mul(t);
}
function pu(e, t) {
  return new this(e).pow(t);
}
function mu(e) {
  var t,
    r,
    n,
    i,
    o = 0,
    s = new this(1),
    a = [];
  if (e === void 0 ? e = this.precision : ne(e, 1, De), n = Math.ceil(e / D), this.crypto) {
    if (crypto.getRandomValues) for (t = crypto.getRandomValues(new Uint32Array(n)); o < n;) i = t[o], i >= 429e7 ? t[o] = crypto.getRandomValues(new Uint32Array(1))[0] : a[o++] = i % 1e7;else if (crypto.randomBytes) {
      for (t = crypto.randomBytes(n *= 4); o < n;) i = t[o] + (t[o + 1] << 8) + (t[o + 2] << 16) + ((t[o + 3] & 127) << 24), i >= 214e7 ? crypto.randomBytes(4).copy(t, o) : (a.push(i % 1e7), o += 4);
      o = n / 4;
    } else throw Error(uo);
  } else for (; o < n;) a[o++] = Math.random() * 1e7 | 0;
  for (n = a[--o], e %= D, n && e && (i = K(10, D - e), a[o] = (n / i | 0) * i); a[o] === 0; o--) a.pop();
  if (o < 0) r = 0, a = [0];else {
    for (r = -1; a[0] === 0; r -= D) a.shift();
    for (n = 1, i = a[0]; i >= 10; i /= 10) n++;
    n < D && (r -= D - n);
  }
  return s.e = r, s.d = a, s;
}
function fu(e) {
  return k(e = new this(e), e.e + 1, this.rounding);
}
function du(e) {
  return e = new this(e), e.d ? e.d[0] ? e.s : 0 * e.s : e.s || NaN;
}
function gu(e) {
  return new this(e).sin();
}
function hu(e) {
  return new this(e).sinh();
}
function yu(e) {
  return new this(e).sqrt();
}
function wu(e, t) {
  return new this(e).sub(t);
}
function Eu() {
  var e = 0,
    t = arguments,
    r = new this(t[e]);
  for (_ = !1; r.s && ++e < t.length;) r = r.plus(t[e]);
  return _ = !0, k(r, this.precision, this.rounding);
}
function bu(e) {
  return new this(e).tan();
}
function xu(e) {
  return new this(e).tanh();
}
function Pu(e) {
  return k(e = new this(e), e.e + 1, 1);
}
R[Symbol["for"]("nodejs.util.inspect.custom")] = R.toString;
R[Symbol.toStringTag] = "Decimal";
var ve = R.constructor = wo(Tn);
br = new ve(br);
xr = new ve(xr);
var Me = exports.Decimal = ve;
function rt(e) {
  return ve.isDecimal(e) ? !0 : e !== null && _typeof(e) == "object" && typeof e.s == "number" && typeof e.e == "number" && typeof e.toFixed == "function" && Array.isArray(e.d);
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Rr = exports.DMMF = {};
or(Rr, {
  ModelAction: function ModelAction() {
    return Ct;
  },
  datamodelEnumToSchemaEnum: function datamodelEnumToSchemaEnum() {
    return vu;
  }
});
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function vu(e) {
  return {
    name: e.name,
    values: e.values.map(function (t) {
      return t.name;
    })
  };
}
f();
u();
c();
p();
m();
var Ct = function (O) {
  return O.findUnique = "findUnique", O.findUniqueOrThrow = "findUniqueOrThrow", O.findFirst = "findFirst", O.findFirstOrThrow = "findFirstOrThrow", O.findMany = "findMany", O.create = "create", O.createMany = "createMany", O.createManyAndReturn = "createManyAndReturn", O.update = "update", O.updateMany = "updateMany", O.updateManyAndReturn = "updateManyAndReturn", O.upsert = "upsert", O["delete"] = "delete", O.deleteMany = "deleteMany", O.groupBy = "groupBy", O.count = "count", O.aggregate = "aggregate", O.findRaw = "findRaw", O.aggregateRaw = "aggregateRaw", O;
}(Ct || {});
var Tu = Qe(Xi());
var Au = {
    red: Ye,
    gray: Bi,
    dim: ur,
    bold: lr,
    underline: _i,
    highlightSource: function highlightSource(e) {
      return e.highlight();
    }
  },
  Ru = {
    red: function red(e) {
      return e;
    },
    gray: function gray(e) {
      return e;
    },
    dim: function dim(e) {
      return e;
    },
    bold: function bold(e) {
      return e;
    },
    underline: function underline(e) {
      return e;
    },
    highlightSource: function highlightSource(e) {
      return e;
    }
  };
function Cu(_ref7) {
  var e = _ref7.message,
    t = _ref7.originalMethod,
    r = _ref7.isPanic,
    n = _ref7.callArguments;
  return {
    functionName: "prisma.".concat(t, "()"),
    message: e,
    isPanic: r !== null && r !== void 0 ? r : !1,
    callArguments: n
  };
}
function Su(_ref8, s) {
  var e = _ref8.functionName,
    t = _ref8.location,
    r = _ref8.message,
    n = _ref8.isPanic,
    i = _ref8.contextLines,
    o = _ref8.callArguments;
  var a = [""],
    l = t ? " in" : ":";
  if (n ? (a.push(s.red("Oops, an unknown error occurred! This is ".concat(s.bold("on us"), ", you did nothing wrong."))), a.push(s.red("It occurred in the ".concat(s.bold("`".concat(e, "`")), " invocation").concat(l)))) : a.push(s.red("Invalid ".concat(s.bold("`".concat(e, "`")), " invocation").concat(l))), t && a.push(s.underline(Iu(t))), i) {
    a.push("");
    var d = [i.toString()];
    o && (d.push(o), d.push(s.dim(")"))), a.push(d.join("")), o && a.push("");
  } else a.push(""), o && a.push(o), a.push("");
  return a.push(r), a.join("\n");
}
function Iu(e) {
  var t = [e.fileName];
  return e.lineNumber && t.push(String(e.lineNumber)), e.columnNumber && t.push(String(e.columnNumber)), t.join(":");
}
function Cr(e) {
  var t = e.showColors ? Au : Ru,
    r;
  return (typeof $getTemplateParameters === "undefined" ? "undefined" : _typeof($getTemplateParameters)) < "u" ? r = $getTemplateParameters(e, t) : r = Cu(e), Su(r, t);
}
f();
u();
c();
p();
m();
var Co = Qe(Sn());
f();
u();
c();
p();
m();
function Po(e, t, r) {
  var n = vo(e),
    i = Ou(n),
    o = Du(i);
  o ? Sr(o, t, r) : t.addErrorMessage(function () {
    return "Unknown error";
  });
}
function vo(e) {
  return e.errors.flatMap(function (t) {
    return t.kind === "Union" ? vo(t) : [t];
  });
}
function Ou(e) {
  var t = new Map(),
    r = [];
  var _iterator5 = _createForOfIteratorHelper(e),
    _step5;
  try {
    for (_iterator5.s(); !(_step5 = _iterator5.n()).done;) {
      var n = _step5.value;
      if (n.kind !== "InvalidArgumentType") {
        r.push(n);
        continue;
      }
      var i = "".concat(n.selectionPath.join("."), ":").concat(n.argumentPath.join(".")),
        o = t.get(i);
      o ? t.set(i, _objectSpread(_objectSpread({}, n), {}, {
        argument: _objectSpread(_objectSpread({}, n.argument), {}, {
          typeNames: ku(o.argument.typeNames, n.argument.typeNames)
        })
      })) : t.set(i, n);
    }
  } catch (err) {
    _iterator5.e(err);
  } finally {
    _iterator5.f();
  }
  return r.push.apply(r, _toConsumableArray(t.values())), r;
}
function ku(e, t) {
  return _toConsumableArray(new Set(e.concat(t)));
}
function Du(e) {
  return xn(e, function (t, r) {
    var n = bo(t),
      i = bo(r);
    return n !== i ? n - i : xo(t) - xo(r);
  });
}
function bo(e) {
  var t = 0;
  return Array.isArray(e.selectionPath) && (t += e.selectionPath.length), Array.isArray(e.argumentPath) && (t += e.argumentPath.length), t;
}
function xo(e) {
  switch (e.kind) {
    case "InvalidArgumentValue":
    case "ValueTooLarge":
      return 20;
    case "InvalidArgumentType":
      return 10;
    case "RequiredArgumentMissing":
      return -10;
    default:
      return 0;
  }
}
f();
u();
c();
p();
m();
var le = /*#__PURE__*/function () {
  function le(t, r) {
    _classCallCheck(this, le);
    _defineProperty(this, "isRequired", !1);
    this.name = t;
    this.value = r;
  }
  return _createClass(le, [{
    key: "makeRequired",
    value: function makeRequired() {
      return this.isRequired = !0, this;
    }
  }, {
    key: "write",
    value: function write(t) {
      var r = t.context.colors.green;
      t.addMarginSymbol(r(this.isRequired ? "+" : "?")), t.write(r(this.name)), this.isRequired || t.write(r("?")), t.write(r(": ")), typeof this.value == "string" ? t.write(r(this.value)) : t.write(this.value);
    }
  }]);
}();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
Ao();
f();
u();
c();
p();
m();
var nt = /*#__PURE__*/function () {
  function nt() {
    var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 0;
    var r = arguments.length > 1 ? arguments[1] : undefined;
    _classCallCheck(this, nt);
    _defineProperty(this, "lines", []);
    _defineProperty(this, "currentLine", "");
    _defineProperty(this, "currentIndent", 0);
    _defineProperty(this, "marginSymbol", void 0);
    _defineProperty(this, "afterNextNewLineCallback", void 0);
    this.context = r;
    this.currentIndent = t;
  }
  return _createClass(nt, [{
    key: "write",
    value: function write(t) {
      return typeof t == "string" ? this.currentLine += t : t.write(this), this;
    }
  }, {
    key: "writeJoined",
    value: function writeJoined(t, r) {
      var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : function (i, o) {
        return o.write(i);
      };
      var i = r.length - 1;
      for (var o = 0; o < r.length; o++) n(r[o], this), o !== i && this.write(t);
      return this;
    }
  }, {
    key: "writeLine",
    value: function writeLine(t) {
      return this.write(t).newLine();
    }
  }, {
    key: "newLine",
    value: function newLine() {
      this.lines.push(this.indentedCurrentLine()), this.currentLine = "", this.marginSymbol = void 0;
      var t = this.afterNextNewLineCallback;
      return this.afterNextNewLineCallback = void 0, t !== null && t !== void 0 && t(), this;
    }
  }, {
    key: "withIndent",
    value: function withIndent(t) {
      return this.indent(), t(this), this.unindent(), this;
    }
  }, {
    key: "afterNextNewline",
    value: function afterNextNewline(t) {
      return this.afterNextNewLineCallback = t, this;
    }
  }, {
    key: "indent",
    value: function indent() {
      return this.currentIndent++, this;
    }
  }, {
    key: "unindent",
    value: function unindent() {
      return this.currentIndent > 0 && this.currentIndent--, this;
    }
  }, {
    key: "addMarginSymbol",
    value: function addMarginSymbol(t) {
      return this.marginSymbol = t, this;
    }
  }, {
    key: "toString",
    value: function toString() {
      return this.lines.concat(this.indentedCurrentLine()).join("\n");
    }
  }, {
    key: "getCurrentLineLength",
    value: function getCurrentLineLength() {
      return this.currentLine.length;
    }
  }, {
    key: "indentedCurrentLine",
    value: function indentedCurrentLine() {
      var t = this.currentLine.padStart(this.currentLine.length + 2 * this.currentIndent);
      return this.marginSymbol ? this.marginSymbol + t.slice(1) : t;
    }
  }]);
}();
To();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Ir = /*#__PURE__*/function () {
  function Ir(t) {
    _classCallCheck(this, Ir);
    this.value = t;
  }
  return _createClass(Ir, [{
    key: "write",
    value: function write(t) {
      t.write(this.value);
    }
  }, {
    key: "markAsError",
    value: function markAsError() {
      this.value.markAsError();
    }
  }]);
}();
f();
u();
c();
p();
m();
var Or = function Or(e) {
    return e;
  },
  kr = {
    bold: Or,
    red: Or,
    green: Or,
    dim: Or,
    enabled: !1
  },
  Ro = {
    bold: lr,
    red: Ye,
    green: Ni,
    dim: ur,
    enabled: !0
  },
  it = {
    write: function write(e) {
      e.writeLine(",");
    }
  };
f();
u();
c();
p();
m();
var we = /*#__PURE__*/function () {
  function we(_t2) {
    _classCallCheck(this, we);
    _defineProperty(this, "isUnderlined", !1);
    _defineProperty(this, "color", function (t) {
      return t;
    });
    this.contents = _t2;
  }
  return _createClass(we, [{
    key: "underline",
    value: function underline() {
      return this.isUnderlined = !0, this;
    }
  }, {
    key: "setColor",
    value: function setColor(t) {
      return this.color = t, this;
    }
  }, {
    key: "write",
    value: function write(t) {
      var _this7 = this;
      var r = t.getCurrentLineLength();
      t.write(this.color(this.contents)), this.isUnderlined && t.afterNextNewline(function () {
        t.write(" ".repeat(r)).writeLine(_this7.color("~".repeat(_this7.contents.length)));
      });
    }
  }]);
}();
f();
u();
c();
p();
m();
var _e = /*#__PURE__*/function () {
  function _e() {
    _classCallCheck(this, _e);
    _defineProperty(this, "hasError", !1);
  }
  return _createClass(_e, [{
    key: "markAsError",
    value: function markAsError() {
      return this.hasError = !0, this;
    }
  }]);
}();
var ot = /*#__PURE__*/function (_e3) {
  function ot() {
    var _this8;
    _classCallCheck(this, ot);
    for (var _len10 = arguments.length, args = new Array(_len10), _key10 = 0; _key10 < _len10; _key10++) {
      args[_key10] = arguments[_key10];
    }
    _this8 = _callSuper(this, ot, [].concat(args));
    _defineProperty(_this8, "items", []);
    return _this8;
  }
  _inherits(ot, _e3);
  return _createClass(ot, [{
    key: "addItem",
    value: function addItem(t) {
      return this.items.push(new Ir(t)), this;
    }
  }, {
    key: "getField",
    value: function getField(t) {
      return this.items[t];
    }
  }, {
    key: "getPrintWidth",
    value: function getPrintWidth() {
      return this.items.length === 0 ? 2 : Math.max.apply(Math, _toConsumableArray(this.items.map(function (r) {
        return r.value.getPrintWidth();
      }))) + 2;
    }
  }, {
    key: "write",
    value: function write(t) {
      if (this.items.length === 0) {
        this.writeEmpty(t);
        return;
      }
      this.writeWithItems(t);
    }
  }, {
    key: "writeEmpty",
    value: function writeEmpty(t) {
      var r = new we("[]");
      this.hasError && r.setColor(t.context.colors.red).underline(), t.write(r);
    }
  }, {
    key: "writeWithItems",
    value: function writeWithItems(t) {
      var _this9 = this;
      var r = t.context.colors;
      t.writeLine("[").withIndent(function () {
        return t.writeJoined(it, _this9.items).newLine();
      }).write("]"), this.hasError && t.afterNextNewline(function () {
        t.writeLine(r.red("~".repeat(_this9.getPrintWidth())));
      });
    }
  }, {
    key: "asObject",
    value: function asObject() {}
  }]);
}(_e);
var st = /*#__PURE__*/function (_e5) {
  function e() {
    var _this0;
    _classCallCheck(this, e);
    for (var _len11 = arguments.length, args = new Array(_len11), _key11 = 0; _key11 < _len11; _key11++) {
      args[_key11] = arguments[_key11];
    }
    _this0 = _callSuper(this, e, [].concat(args));
    _defineProperty(_this0, "fields", {});
    _defineProperty(_this0, "suggestions", []);
    return _this0;
  }
  _inherits(e, _e5);
  return _createClass(e, [{
    key: "addField",
    value: function addField(t) {
      this.fields[t.name] = t;
    }
  }, {
    key: "addSuggestion",
    value: function addSuggestion(t) {
      this.suggestions.push(t);
    }
  }, {
    key: "getField",
    value: function getField(t) {
      return this.fields[t];
    }
  }, {
    key: "getDeepField",
    value: function getDeepField(t) {
      var _t3 = _toArray(t),
        r = _t3[0],
        n = _arrayLikeToArray(_t3).slice(1),
        i = this.getField(r);
      if (!i) return;
      var o = i;
      var _iterator6 = _createForOfIteratorHelper(n),
        _step6;
      try {
        for (_iterator6.s(); !(_step6 = _iterator6.n()).done;) {
          var s = _step6.value;
          var a = void 0;
          if (o.value instanceof e ? a = o.value.getField(s) : o.value instanceof ot && (a = o.value.getField(Number(s))), !a) return;
          o = a;
        }
      } catch (err) {
        _iterator6.e(err);
      } finally {
        _iterator6.f();
      }
      return o;
    }
  }, {
    key: "getDeepFieldValue",
    value: function getDeepFieldValue(t) {
      var _this$getDeepField;
      return t.length === 0 ? this : (_this$getDeepField = this.getDeepField(t)) === null || _this$getDeepField === void 0 ? void 0 : _this$getDeepField.value;
    }
  }, {
    key: "hasField",
    value: function hasField(t) {
      return !!this.getField(t);
    }
  }, {
    key: "removeAllFields",
    value: function removeAllFields() {
      this.fields = {};
    }
  }, {
    key: "removeField",
    value: function removeField(t) {
      delete this.fields[t];
    }
  }, {
    key: "getFields",
    value: function getFields() {
      return this.fields;
    }
  }, {
    key: "isEmpty",
    value: function isEmpty() {
      return Object.keys(this.fields).length === 0;
    }
  }, {
    key: "getFieldValue",
    value: function getFieldValue(t) {
      var _this$getField;
      return (_this$getField = this.getField(t)) === null || _this$getField === void 0 ? void 0 : _this$getField.value;
    }
  }, {
    key: "getDeepSubSelectionValue",
    value: function getDeepSubSelectionValue(t) {
      var r = this;
      var _iterator7 = _createForOfIteratorHelper(t),
        _step7;
      try {
        for (_iterator7.s(); !(_step7 = _iterator7.n()).done;) {
          var n = _step7.value;
          if (!(r instanceof e)) return;
          var i = r.getSubSelectionValue(n);
          if (!i) return;
          r = i;
        }
      } catch (err) {
        _iterator7.e(err);
      } finally {
        _iterator7.f();
      }
      return r;
    }
  }, {
    key: "getDeepSelectionParent",
    value: function getDeepSelectionParent(t) {
      var r = this.getSelectionParent();
      if (!r) return;
      var n = r;
      var _iterator8 = _createForOfIteratorHelper(t),
        _step8;
      try {
        for (_iterator8.s(); !(_step8 = _iterator8.n()).done;) {
          var i = _step8.value;
          var o = n.value.getFieldValue(i);
          if (!o || !(o instanceof e)) return;
          var s = o.getSelectionParent();
          if (!s) return;
          n = s;
        }
      } catch (err) {
        _iterator8.e(err);
      } finally {
        _iterator8.f();
      }
      return n;
    }
  }, {
    key: "getSelectionParent",
    value: function getSelectionParent() {
      var _this$getField2, _this$getField3;
      var t = (_this$getField2 = this.getField("select")) === null || _this$getField2 === void 0 ? void 0 : _this$getField2.value.asObject();
      if (t) return {
        kind: "select",
        value: t
      };
      var r = (_this$getField3 = this.getField("include")) === null || _this$getField3 === void 0 ? void 0 : _this$getField3.value.asObject();
      if (r) return {
        kind: "include",
        value: r
      };
    }
  }, {
    key: "getSubSelectionValue",
    value: function getSubSelectionValue(t) {
      var _this$getSelectionPar;
      return (_this$getSelectionPar = this.getSelectionParent()) === null || _this$getSelectionPar === void 0 ? void 0 : _this$getSelectionPar.value.fields[t].value;
    }
  }, {
    key: "getPrintWidth",
    value: function getPrintWidth() {
      var t = Object.values(this.fields);
      return t.length == 0 ? 2 : Math.max.apply(Math, _toConsumableArray(t.map(function (n) {
        return n.getPrintWidth();
      }))) + 2;
    }
  }, {
    key: "write",
    value: function write(t) {
      var r = Object.values(this.fields);
      if (r.length === 0 && this.suggestions.length === 0) {
        this.writeEmpty(t);
        return;
      }
      this.writeWithContents(t, r);
    }
  }, {
    key: "asObject",
    value: function asObject() {
      return this;
    }
  }, {
    key: "writeEmpty",
    value: function writeEmpty(t) {
      var r = new we("{}");
      this.hasError && r.setColor(t.context.colors.red).underline(), t.write(r);
    }
  }, {
    key: "writeWithContents",
    value: function writeWithContents(t, r) {
      var _this1 = this;
      t.writeLine("{").withIndent(function () {
        t.writeJoined(it, [].concat(_toConsumableArray(r), _toConsumableArray(_this1.suggestions))).newLine();
      }), t.write("}"), this.hasError && t.afterNextNewline(function () {
        t.writeLine(t.context.colors.red("~".repeat(_this1.getPrintWidth())));
      });
    }
  }]);
}(_e);
f();
u();
c();
p();
m();
var H = /*#__PURE__*/function (_e6) {
  function H(r) {
    var _this10;
    _classCallCheck(this, H);
    _this10 = _callSuper(this, H);
    _this10.text = r;
    return _this10;
  }
  _inherits(H, _e6);
  return _createClass(H, [{
    key: "getPrintWidth",
    value: function getPrintWidth() {
      return this.text.length;
    }
  }, {
    key: "write",
    value: function write(r) {
      var n = new we(this.text);
      this.hasError && n.underline().setColor(r.context.colors.red), r.write(n);
    }
  }, {
    key: "asObject",
    value: function asObject() {}
  }]);
}(_e);
f();
u();
c();
p();
m();
var St = /*#__PURE__*/function () {
  function St() {
    _classCallCheck(this, St);
    _defineProperty(this, "fields", []);
  }
  return _createClass(St, [{
    key: "addField",
    value: function addField(t, r) {
      return this.fields.push({
        write: function write(n) {
          var _n$context$colors = n.context.colors,
            i = _n$context$colors.green,
            o = _n$context$colors.dim;
          n.write(i(o("".concat(t, ": ").concat(r)))).addMarginSymbol(i(o("+")));
        }
      }), this;
    }
  }, {
    key: "write",
    value: function write(t) {
      var _this11 = this;
      var r = t.context.colors.green;
      t.writeLine(r("{")).withIndent(function () {
        t.writeJoined(it, _this11.fields).newLine();
      }).write(r("}")).addMarginSymbol(r("+"));
    }
  }]);
}();
function Sr(e, t, r) {
  switch (e.kind) {
    case "MutuallyExclusiveFields":
      Mu(e, t);
      break;
    case "IncludeOnScalar":
      _u(e, t);
      break;
    case "EmptySelection":
      Nu(e, t, r);
      break;
    case "UnknownSelectionField":
      Bu(e, t);
      break;
    case "InvalidSelectionValue":
      qu(e, t);
      break;
    case "UnknownArgument":
      Vu(e, t);
      break;
    case "UnknownInputField":
      $u(e, t);
      break;
    case "RequiredArgumentMissing":
      ju(e, t);
      break;
    case "InvalidArgumentType":
      Gu(e, t);
      break;
    case "InvalidArgumentValue":
      Ju(e, t);
      break;
    case "ValueTooLarge":
      Qu(e, t);
      break;
    case "SomeFieldsMissing":
      Ku(e, t);
      break;
    case "TooManyFieldsGiven":
      Wu(e, t);
      break;
    case "Union":
      Po(e, t, r);
      break;
    default:
      throw new Error("not implemented: " + e.kind);
  }
}
function Mu(e, t) {
  var _t$arguments$getDeepS, _r$getField, _r$getField2;
  var r = (_t$arguments$getDeepS = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS === void 0 ? void 0 : _t$arguments$getDeepS.asObject();
  r && ((_r$getField = r.getField(e.firstField)) !== null && _r$getField !== void 0 && _r$getField.markAsError(), (_r$getField2 = r.getField(e.secondField)) !== null && _r$getField2 !== void 0 && _r$getField2.markAsError()), t.addErrorMessage(function (n) {
    return "Please ".concat(n.bold("either"), " use ").concat(n.green("`".concat(e.firstField, "`")), " or ").concat(n.green("`".concat(e.secondField, "`")), ", but ").concat(n.red("not both"), " at the same time.");
  });
}
function _u(e, t) {
  var _t$arguments$getDeepS2, _o$getField;
  var _at = at(e.selectionPath),
    _at2 = _slicedToArray(_at, 2),
    r = _at2[0],
    n = _at2[1],
    i = e.outputType,
    o = (_t$arguments$getDeepS2 = t.arguments.getDeepSelectionParent(r)) === null || _t$arguments$getDeepS2 === void 0 ? void 0 : _t$arguments$getDeepS2.value;
  if (o && ((_o$getField = o.getField(n)) !== null && _o$getField !== void 0 && _o$getField.markAsError(), i)) {
    var _iterator9 = _createForOfIteratorHelper(i.fields),
      _step9;
    try {
      for (_iterator9.s(); !(_step9 = _iterator9.n()).done;) {
        var s = _step9.value;
        s.isRelation && o.addSuggestion(new le(s.name, "true"));
      }
    } catch (err) {
      _iterator9.e(err);
    } finally {
      _iterator9.f();
    }
  }
  t.addErrorMessage(function (s) {
    var a = "Invalid scalar field ".concat(s.red("`".concat(n, "`")), " for ").concat(s.bold("include"), " statement");
    return i ? a += " on model ".concat(s.bold(i.name), ". ").concat(It(s)) : a += ".", a += "\nNote that ".concat(s.bold("include"), " statements only accept relation fields."), a;
  });
}
function Nu(e, t, r) {
  var _t$arguments$getDeepS3;
  var n = (_t$arguments$getDeepS3 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS3 === void 0 ? void 0 : _t$arguments$getDeepS3.asObject();
  if (n) {
    var _n$getField;
    var i = (_n$getField = n.getField("omit")) === null || _n$getField === void 0 ? void 0 : _n$getField.value.asObject();
    if (i) {
      Fu(e, t, i);
      return;
    }
    if (n.hasField("select")) {
      Lu(e, t);
      return;
    }
  }
  if (r !== null && r !== void 0 && r[Se(e.outputType.name)]) {
    Uu(e, t);
    return;
  }
  t.addErrorMessage(function () {
    return "Unknown field at \"".concat(e.selectionPath.join("."), " selection\"");
  });
}
function Fu(e, t, r) {
  r.removeAllFields();
  var _iterator0 = _createForOfIteratorHelper(e.outputType.fields),
    _step0;
  try {
    for (_iterator0.s(); !(_step0 = _iterator0.n()).done;) {
      var n = _step0.value;
      r.addSuggestion(new le(n.name, "false"));
    }
  } catch (err) {
    _iterator0.e(err);
  } finally {
    _iterator0.f();
  }
  t.addErrorMessage(function (n) {
    return "The ".concat(n.red("omit"), " statement includes every field of the model ").concat(n.bold(e.outputType.name), ". At least one field must be included in the result");
  });
}
function Lu(e, t) {
  var _t$arguments$getDeepS4, _n$isEmpty;
  var r = e.outputType,
    n = (_t$arguments$getDeepS4 = t.arguments.getDeepSelectionParent(e.selectionPath)) === null || _t$arguments$getDeepS4 === void 0 ? void 0 : _t$arguments$getDeepS4.value,
    i = (_n$isEmpty = n === null || n === void 0 ? void 0 : n.isEmpty()) !== null && _n$isEmpty !== void 0 ? _n$isEmpty : !1;
  n && (n.removeAllFields(), Oo(n, r)), t.addErrorMessage(function (o) {
    return i ? "The ".concat(o.red("`select`"), " statement for type ").concat(o.bold(r.name), " must not be empty. ").concat(It(o)) : "The ".concat(o.red("`select`"), " statement for type ").concat(o.bold(r.name), " needs ").concat(o.bold("at least one truthy value"), ".");
  });
}
function Uu(e, t) {
  var r = new St();
  var _iterator1 = _createForOfIteratorHelper(e.outputType.fields),
    _step1;
  try {
    for (_iterator1.s(); !(_step1 = _iterator1.n()).done;) {
      var _i3 = _step1.value;
      _i3.isRelation || r.addField(_i3.name, "false");
    }
  } catch (err) {
    _iterator1.e(err);
  } finally {
    _iterator1.f();
  }
  var n = new le("omit", r).makeRequired();
  if (e.selectionPath.length === 0) t.arguments.addSuggestion(n);else {
    var _t$arguments$getDeepS5;
    var _at3 = at(e.selectionPath),
      _at4 = _slicedToArray(_at3, 2),
      i = _at4[0],
      o = _at4[1],
      a = (_t$arguments$getDeepS5 = t.arguments.getDeepSelectionParent(i)) === null || _t$arguments$getDeepS5 === void 0 || (_t$arguments$getDeepS5 = _t$arguments$getDeepS5.value.asObject()) === null || _t$arguments$getDeepS5 === void 0 ? void 0 : _t$arguments$getDeepS5.getField(o);
    if (a) {
      var _a$value$asObject;
      var l = (_a$value$asObject = a === null || a === void 0 ? void 0 : a.value.asObject()) !== null && _a$value$asObject !== void 0 ? _a$value$asObject : new st();
      l.addSuggestion(n), a.value = l;
    }
  }
  t.addErrorMessage(function (i) {
    return "The global ".concat(i.red("omit"), " configuration excludes every field of the model ").concat(i.bold(e.outputType.name), ". At least one field must be included in the result");
  });
}
function Bu(e, t) {
  var r = ko(e.selectionPath, t);
  if (r.parentKind !== "unknown") {
    r.field.markAsError();
    var n = r.parent;
    switch (r.parentKind) {
      case "select":
        Oo(n, e.outputType);
        break;
      case "include":
        Hu(n, e.outputType);
        break;
      case "omit":
        zu(n, e.outputType);
        break;
    }
  }
  t.addErrorMessage(function (n) {
    var i = ["Unknown field ".concat(n.red("`".concat(r.fieldName, "`")))];
    return r.parentKind !== "unknown" && i.push("for ".concat(n.bold(r.parentKind), " statement")), i.push("on model ".concat(n.bold("`".concat(e.outputType.name, "`")), ".")), i.push(It(n)), i.join(" ");
  });
}
function qu(e, t) {
  var r = ko(e.selectionPath, t);
  r.parentKind !== "unknown" && r.field.value.markAsError(), t.addErrorMessage(function (n) {
    return "Invalid value for selection field `".concat(n.red(r.fieldName), "`: ").concat(e.underlyingError);
  });
}
function Vu(e, t) {
  var _t$arguments$getDeepS6, _n$getField2;
  var r = e.argumentPath[0],
    n = (_t$arguments$getDeepS6 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS6 === void 0 ? void 0 : _t$arguments$getDeepS6.asObject();
  n && ((_n$getField2 = n.getField(r)) !== null && _n$getField2 !== void 0 && _n$getField2.markAsError(), Yu(n, e.arguments)), t.addErrorMessage(function (i) {
    return So(i, r, e.arguments.map(function (o) {
      return o.name;
    }));
  });
}
function $u(e, t) {
  var _t$arguments$getDeepS7;
  var _at5 = at(e.argumentPath),
    _at6 = _slicedToArray(_at5, 2),
    r = _at6[0],
    n = _at6[1],
    i = (_t$arguments$getDeepS7 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS7 === void 0 ? void 0 : _t$arguments$getDeepS7.asObject();
  if (i) {
    var _i$getDeepField, _i$getDeepFieldValue;
    (_i$getDeepField = i.getDeepField(e.argumentPath)) === null || _i$getDeepField === void 0 || _i$getDeepField.markAsError();
    var o = (_i$getDeepFieldValue = i.getDeepFieldValue(r)) === null || _i$getDeepFieldValue === void 0 ? void 0 : _i$getDeepFieldValue.asObject();
    o && Do(o, e.inputType);
  }
  t.addErrorMessage(function (o) {
    return So(o, n, e.inputType.fields.map(function (s) {
      return s.name;
    }));
  });
}
function So(e, t, r) {
  var n = ["Unknown argument `".concat(e.red(t), "`.")],
    i = Xu(t, r);
  return i && n.push("Did you mean `".concat(e.green(i), "`?")), r.length > 0 && n.push(It(e)), n.join(" ");
}
function ju(e, t) {
  var _t$arguments$getDeepS8, _n$getDeepFieldValue;
  var r;
  t.addErrorMessage(function (l) {
    var _r3;
    return ((_r3 = r) === null || _r3 === void 0 ? void 0 : _r3.value) instanceof H && r.value.text === "null" ? "Argument `".concat(l.green(o), "` must not be ").concat(l.red("null"), ".") : "Argument `".concat(l.green(o), "` is missing.");
  });
  var n = (_t$arguments$getDeepS8 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS8 === void 0 ? void 0 : _t$arguments$getDeepS8.asObject();
  if (!n) return;
  var _at7 = at(e.argumentPath),
    _at8 = _slicedToArray(_at7, 2),
    i = _at8[0],
    o = _at8[1],
    s = new St(),
    a = (_n$getDeepFieldValue = n.getDeepFieldValue(i)) === null || _n$getDeepFieldValue === void 0 ? void 0 : _n$getDeepFieldValue.asObject();
  if (a) {
    if (r = a.getField(o), r && a.removeField(o), e.inputTypes.length === 1 && e.inputTypes[0].kind === "object") {
      var _iterator10 = _createForOfIteratorHelper(e.inputTypes[0].fields),
        _step10;
      try {
        for (_iterator10.s(); !(_step10 = _iterator10.n()).done;) {
          var l = _step10.value;
          s.addField(l.name, l.typeNames.join(" | "));
        }
      } catch (err) {
        _iterator10.e(err);
      } finally {
        _iterator10.f();
      }
      a.addSuggestion(new le(o, s).makeRequired());
    } else {
      var _l2 = e.inputTypes.map(Io).join(" | ");
      a.addSuggestion(new le(o, _l2).makeRequired());
    }
    if (e.dependentArgumentPath) {
      var _n$getDeepField;
      (_n$getDeepField = n.getDeepField(e.dependentArgumentPath)) === null || _n$getDeepField === void 0 || _n$getDeepField.markAsError();
      var _at9 = at(e.dependentArgumentPath),
        _at0 = _slicedToArray(_at9, 2),
        _l3 = _at0[1];
      t.addErrorMessage(function (d) {
        return "Argument `".concat(d.green(o), "` is required because argument `").concat(d.green(_l3), "` was provided.");
      });
    }
  }
}
function Io(e) {
  return e.kind === "list" ? "".concat(Io(e.elementType), "[]") : e.name;
}
function Gu(e, t) {
  var _t$arguments$getDeepS9, _n$getDeepFieldValue2;
  var r = e.argument.name,
    n = (_t$arguments$getDeepS9 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS9 === void 0 ? void 0 : _t$arguments$getDeepS9.asObject();
  n && (_n$getDeepFieldValue2 = n.getDeepFieldValue(e.argumentPath)) !== null && _n$getDeepFieldValue2 !== void 0 && _n$getDeepFieldValue2.markAsError(), t.addErrorMessage(function (i) {
    var o = Dr("or", e.argument.typeNames.map(function (s) {
      return i.green(s);
    }));
    return "Argument `".concat(i.bold(r), "`: Invalid value provided. Expected ").concat(o, ", provided ").concat(i.red(e.inferredType), ".");
  });
}
function Ju(e, t) {
  var _t$arguments$getDeepS0, _n$getDeepFieldValue3;
  var r = e.argument.name,
    n = (_t$arguments$getDeepS0 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS0 === void 0 ? void 0 : _t$arguments$getDeepS0.asObject();
  n && (_n$getDeepFieldValue3 = n.getDeepFieldValue(e.argumentPath)) !== null && _n$getDeepFieldValue3 !== void 0 && _n$getDeepFieldValue3.markAsError(), t.addErrorMessage(function (i) {
    var o = ["Invalid value for argument `".concat(i.bold(r), "`")];
    if (e.underlyingError && o.push(": ".concat(e.underlyingError)), o.push("."), e.argument.typeNames.length > 0) {
      var s = Dr("or", e.argument.typeNames.map(function (a) {
        return i.green(a);
      }));
      o.push(" Expected ".concat(s, "."));
    }
    return o.join("");
  });
}
function Qu(e, t) {
  var _t$arguments$getDeepS1;
  var r = e.argument.name,
    n = (_t$arguments$getDeepS1 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS1 === void 0 ? void 0 : _t$arguments$getDeepS1.asObject(),
    i;
  if (n) {
    var _n$getDeepField2;
    var s = (_n$getDeepField2 = n.getDeepField(e.argumentPath)) === null || _n$getDeepField2 === void 0 ? void 0 : _n$getDeepField2.value;
    s !== null && s !== void 0 && s.markAsError(), s instanceof H && (i = s.text);
  }
  t.addErrorMessage(function (o) {
    var s = ["Unable to fit value"];
    return i && s.push(o.red(i)), s.push("into a 64-bit signed integer for field `".concat(o.bold(r), "`")), s.join(" ");
  });
}
function Ku(e, t) {
  var _t$arguments$getDeepS10;
  var r = e.argumentPath[e.argumentPath.length - 1],
    n = (_t$arguments$getDeepS10 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS10 === void 0 ? void 0 : _t$arguments$getDeepS10.asObject();
  if (n) {
    var _n$getDeepFieldValue4;
    var i = (_n$getDeepFieldValue4 = n.getDeepFieldValue(e.argumentPath)) === null || _n$getDeepFieldValue4 === void 0 ? void 0 : _n$getDeepFieldValue4.asObject();
    i && Do(i, e.inputType);
  }
  t.addErrorMessage(function (i) {
    var o = ["Argument `".concat(i.bold(r), "` of type ").concat(i.bold(e.inputType.name), " needs")];
    return e.constraints.minFieldCount === 1 ? e.constraints.requiredFields ? o.push("".concat(i.green("at least one of"), " ").concat(Dr("or", e.constraints.requiredFields.map(function (s) {
      return "`".concat(i.bold(s), "`");
    })), " arguments.")) : o.push("".concat(i.green("at least one"), " argument.")) : o.push("".concat(i.green("at least ".concat(e.constraints.minFieldCount)), " arguments.")), o.push(It(i)), o.join(" ");
  });
}
function Wu(e, t) {
  var _t$arguments$getDeepS11;
  var r = e.argumentPath[e.argumentPath.length - 1],
    n = (_t$arguments$getDeepS11 = t.arguments.getDeepSubSelectionValue(e.selectionPath)) === null || _t$arguments$getDeepS11 === void 0 ? void 0 : _t$arguments$getDeepS11.asObject(),
    i = [];
  if (n) {
    var _n$getDeepFieldValue5;
    var o = (_n$getDeepFieldValue5 = n.getDeepFieldValue(e.argumentPath)) === null || _n$getDeepFieldValue5 === void 0 ? void 0 : _n$getDeepFieldValue5.asObject();
    o && (o.markAsError(), i = Object.keys(o.getFields()));
  }
  t.addErrorMessage(function (o) {
    var s = ["Argument `".concat(o.bold(r), "` of type ").concat(o.bold(e.inputType.name), " needs")];
    return e.constraints.minFieldCount === 1 && e.constraints.maxFieldCount == 1 ? s.push("".concat(o.green("exactly one"), " argument,")) : e.constraints.maxFieldCount == 1 ? s.push("".concat(o.green("at most one"), " argument,")) : s.push("".concat(o.green("at most ".concat(e.constraints.maxFieldCount)), " arguments,")), s.push("but you provided ".concat(Dr("and", i.map(function (a) {
      return o.red(a);
    })), ". Please choose")), e.constraints.maxFieldCount === 1 ? s.push("one.") : s.push("".concat(e.constraints.maxFieldCount, ".")), s.join(" ");
  });
}
function Oo(e, t) {
  var _iterator11 = _createForOfIteratorHelper(t.fields),
    _step11;
  try {
    for (_iterator11.s(); !(_step11 = _iterator11.n()).done;) {
      var r = _step11.value;
      e.hasField(r.name) || e.addSuggestion(new le(r.name, "true"));
    }
  } catch (err) {
    _iterator11.e(err);
  } finally {
    _iterator11.f();
  }
}
function Hu(e, t) {
  var _iterator12 = _createForOfIteratorHelper(t.fields),
    _step12;
  try {
    for (_iterator12.s(); !(_step12 = _iterator12.n()).done;) {
      var r = _step12.value;
      r.isRelation && !e.hasField(r.name) && e.addSuggestion(new le(r.name, "true"));
    }
  } catch (err) {
    _iterator12.e(err);
  } finally {
    _iterator12.f();
  }
}
function zu(e, t) {
  var _iterator13 = _createForOfIteratorHelper(t.fields),
    _step13;
  try {
    for (_iterator13.s(); !(_step13 = _iterator13.n()).done;) {
      var r = _step13.value;
      !e.hasField(r.name) && !r.isRelation && e.addSuggestion(new le(r.name, "true"));
    }
  } catch (err) {
    _iterator13.e(err);
  } finally {
    _iterator13.f();
  }
}
function Yu(e, t) {
  var _iterator14 = _createForOfIteratorHelper(t),
    _step14;
  try {
    for (_iterator14.s(); !(_step14 = _iterator14.n()).done;) {
      var r = _step14.value;
      e.hasField(r.name) || e.addSuggestion(new le(r.name, r.typeNames.join(" | ")));
    }
  } catch (err) {
    _iterator14.e(err);
  } finally {
    _iterator14.f();
  }
}
function ko(e, t) {
  var _t$arguments$getDeepS12, _i$getFieldValue, _i$getFieldValue2, _i$getFieldValue3;
  var _at1 = at(e),
    _at10 = _slicedToArray(_at1, 2),
    r = _at10[0],
    n = _at10[1],
    i = (_t$arguments$getDeepS12 = t.arguments.getDeepSubSelectionValue(r)) === null || _t$arguments$getDeepS12 === void 0 ? void 0 : _t$arguments$getDeepS12.asObject();
  if (!i) return {
    parentKind: "unknown",
    fieldName: n
  };
  var o = (_i$getFieldValue = i.getFieldValue("select")) === null || _i$getFieldValue === void 0 ? void 0 : _i$getFieldValue.asObject(),
    s = (_i$getFieldValue2 = i.getFieldValue("include")) === null || _i$getFieldValue2 === void 0 ? void 0 : _i$getFieldValue2.asObject(),
    a = (_i$getFieldValue3 = i.getFieldValue("omit")) === null || _i$getFieldValue3 === void 0 ? void 0 : _i$getFieldValue3.asObject(),
    l = o === null || o === void 0 ? void 0 : o.getField(n);
  return o && l ? {
    parentKind: "select",
    parent: o,
    field: l,
    fieldName: n
  } : (l = s === null || s === void 0 ? void 0 : s.getField(n), s && l ? {
    parentKind: "include",
    field: l,
    parent: s,
    fieldName: n
  } : (l = a === null || a === void 0 ? void 0 : a.getField(n), a && l ? {
    parentKind: "omit",
    field: l,
    parent: a,
    fieldName: n
  } : {
    parentKind: "unknown",
    fieldName: n
  }));
}
function Do(e, t) {
  if (t.kind === "object") {
    var _iterator15 = _createForOfIteratorHelper(t.fields),
      _step15;
    try {
      for (_iterator15.s(); !(_step15 = _iterator15.n()).done;) {
        var r = _step15.value;
        e.hasField(r.name) || e.addSuggestion(new le(r.name, r.typeNames.join(" | ")));
      }
    } catch (err) {
      _iterator15.e(err);
    } finally {
      _iterator15.f();
    }
  }
}
function at(e) {
  var t = _toConsumableArray(e),
    r = t.pop();
  if (!r) throw new Error("unexpected empty path");
  return [t, r];
}
function It(_ref9) {
  var e = _ref9.green,
    t = _ref9.enabled;
  return "Available options are " + (t ? "listed in ".concat(e("green")) : "marked with ?") + ".";
}
function Dr(e, t) {
  if (t.length === 1) return t[0];
  var r = _toConsumableArray(t),
    n = r.pop();
  return "".concat(r.join(", "), " ").concat(e, " ").concat(n);
}
var Zu = 3;
function Xu(e, t) {
  var r = 1 / 0,
    n;
  var _iterator16 = _createForOfIteratorHelper(t),
    _step16;
  try {
    for (_iterator16.s(); !(_step16 = _iterator16.n()).done;) {
      var i = _step16.value;
      var o = (0, Co["default"])(e, i);
      o > Zu || o < r && (r = o, n = i);
    }
  } catch (err) {
    _iterator16.e(err);
  } finally {
    _iterator16.f();
  }
  return n;
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Ot = /*#__PURE__*/function () {
  function Ot(t, r, n, i, o) {
    _classCallCheck(this, Ot);
    _defineProperty(this, "modelName", void 0);
    _defineProperty(this, "name", void 0);
    _defineProperty(this, "typeName", void 0);
    _defineProperty(this, "isList", void 0);
    _defineProperty(this, "isEnum", void 0);
    this.modelName = t, this.name = r, this.typeName = n, this.isList = i, this.isEnum = o;
  }
  return _createClass(Ot, [{
    key: "_toGraphQLInputType",
    value: function _toGraphQLInputType() {
      var t = this.isList ? "List" : "",
        r = this.isEnum ? "Enum" : "";
      return "".concat(t).concat(r).concat(this.typeName, "FieldRefInput<").concat(this.modelName, ">");
    }
  }]);
}();
function lt(e) {
  return e instanceof Ot;
}
f();
u();
c();
p();
m();
var Mr = Symbol(),
  On = new WeakMap(),
  Te = /*#__PURE__*/function () {
    function Te(t) {
      _classCallCheck(this, Te);
      t === Mr ? On.set(this, "Prisma.".concat(this._getName())) : On.set(this, "new Prisma.".concat(this._getNamespace(), ".").concat(this._getName(), "()"));
    }
    return _createClass(Te, [{
      key: "_getName",
      value: function _getName() {
        return this.constructor.name;
      }
    }, {
      key: "toString",
      value: function toString() {
        return On.get(this);
      }
    }]);
  }(),
  kt = /*#__PURE__*/function (_Te) {
    function kt() {
      _classCallCheck(this, kt);
      return _callSuper(this, kt, arguments);
    }
    _inherits(kt, _Te);
    return _createClass(kt, [{
      key: "_getNamespace",
      value: function _getNamespace() {
        return "NullTypes";
      }
    }]);
  }(Te),
  Dt = (_e7 = /*#__PURE__*/new WeakMap(), /*#__PURE__*/function (_kt) {
    function Dt() {
      var _this12;
      _classCallCheck(this, Dt);
      for (var _len12 = arguments.length, args = new Array(_len12), _key12 = 0; _key12 < _len12; _key12++) {
        args[_key12] = arguments[_key12];
      }
      _this12 = _callSuper(this, Dt, [].concat(args));
      _classPrivateFieldInitSpec(_this12, _e7, void 0);
      return _this12;
    }
    _inherits(Dt, _kt);
    return _createClass(Dt);
  }(kt));
Dn(Dt, "DbNull");
var Mt = (_e8 = /*#__PURE__*/new WeakMap(), /*#__PURE__*/function (_kt2) {
  function Mt() {
    var _this13;
    _classCallCheck(this, Mt);
    for (var _len13 = arguments.length, args = new Array(_len13), _key13 = 0; _key13 < _len13; _key13++) {
      args[_key13] = arguments[_key13];
    }
    _this13 = _callSuper(this, Mt, [].concat(args));
    _classPrivateFieldInitSpec(_this13, _e8, void 0);
    return _this13;
  }
  _inherits(Mt, _kt2);
  return _createClass(Mt);
}(kt));
Dn(Mt, "JsonNull");
var _t = (_e9 = /*#__PURE__*/new WeakMap(), /*#__PURE__*/function (_kt3) {
  function _t() {
    var _this14;
    _classCallCheck(this, _t);
    for (var _len14 = arguments.length, args = new Array(_len14), _key14 = 0; _key14 < _len14; _key14++) {
      args[_key14] = arguments[_key14];
    }
    _this14 = _callSuper(this, _t, [].concat(args));
    _classPrivateFieldInitSpec(_this14, _e9, void 0);
    return _this14;
  }
  _inherits(_t, _kt3);
  return _createClass(_t);
}(kt));
Dn(_t, "AnyNull");
var kn = exports.objectEnumValues = {
  classes: {
    DbNull: Dt,
    JsonNull: Mt,
    AnyNull: _t
  },
  instances: {
    DbNull: new Dt(Mr),
    JsonNull: new Mt(Mr),
    AnyNull: new _t(Mr)
  }
};
function Dn(e, t) {
  Object.defineProperty(e, "name", {
    value: t,
    configurable: !0
  });
}
f();
u();
c();
p();
m();
var Mo = ": ",
  _r = /*#__PURE__*/function () {
    function _r(t, r) {
      _classCallCheck(this, _r);
      _defineProperty(this, "hasError", !1);
      this.name = t;
      this.value = r;
    }
    return _createClass(_r, [{
      key: "markAsError",
      value: function markAsError() {
        this.hasError = !0;
      }
    }, {
      key: "getPrintWidth",
      value: function getPrintWidth() {
        return this.name.length + this.value.getPrintWidth() + Mo.length;
      }
    }, {
      key: "write",
      value: function write(t) {
        var r = new we(this.name);
        this.hasError && r.underline().setColor(t.context.colors.red), t.write(r).write(Mo).write(this.value);
      }
    }]);
  }();
var Mn = /*#__PURE__*/function () {
  function Mn(t) {
    _classCallCheck(this, Mn);
    _defineProperty(this, "arguments", void 0);
    _defineProperty(this, "errorMessages", []);
    this.arguments = t;
  }
  return _createClass(Mn, [{
    key: "write",
    value: function write(t) {
      t.write(this.arguments);
    }
  }, {
    key: "addErrorMessage",
    value: function addErrorMessage(t) {
      this.errorMessages.push(t);
    }
  }, {
    key: "renderAllMessages",
    value: function renderAllMessages(t) {
      return this.errorMessages.map(function (r) {
        return r(t);
      }).join("\n");
    }
  }]);
}();
function ut(e) {
  return new Mn(_o(e));
}
function _o(e) {
  var t = new st();
  for (var _i4 = 0, _Object$entries = Object.entries(e); _i4 < _Object$entries.length; _i4++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i4], 2),
      r = _Object$entries$_i[0],
      n = _Object$entries$_i[1];
    var i = new _r(r, No(n));
    t.addField(i);
  }
  return t;
}
function No(e) {
  if (typeof e == "string") return new H(JSON.stringify(e));
  if (typeof e == "number" || typeof e == "boolean") return new H(String(e));
  if (typeof e == "bigint") return new H("".concat(e, "n"));
  if (e === null) return new H("null");
  if (e === void 0) return new H("undefined");
  if (rt(e)) return new H("new Prisma.Decimal(\"".concat(e.toFixed(), "\")"));
  if (e instanceof Uint8Array) return w.Buffer.isBuffer(e) ? new H("Buffer.alloc(".concat(e.byteLength, ")")) : new H("new Uint8Array(".concat(e.byteLength, ")"));
  if (e instanceof Date) {
    var t = yr(e) ? e.toISOString() : "Invalid Date";
    return new H("new Date(\"".concat(t, "\")"));
  }
  return e instanceof Te ? new H("Prisma.".concat(e._getName())) : lt(e) ? new H("prisma.".concat(Se(e.modelName), ".$fields.").concat(e.name)) : Array.isArray(e) ? ec(e) : _typeof(e) == "object" ? _o(e) : new H(Object.prototype.toString.call(e));
}
function ec(e) {
  var t = new ot();
  var _iterator17 = _createForOfIteratorHelper(e),
    _step17;
  try {
    for (_iterator17.s(); !(_step17 = _iterator17.n()).done;) {
      var r = _step17.value;
      t.addItem(No(r));
    }
  } catch (err) {
    _iterator17.e(err);
  } finally {
    _iterator17.f();
  }
  return t;
}
function Nr(e, t) {
  var r = t === "pretty" ? Ro : kr,
    n = e.renderAllMessages(r),
    i = new nt(0, {
      colors: r
    }).write(e).toString();
  return {
    message: n,
    args: i
  };
}
function Fr(_ref0) {
  var e = _ref0.args,
    t = _ref0.errors,
    r = _ref0.errorFormat,
    n = _ref0.callsite,
    i = _ref0.originalMethod,
    o = _ref0.clientVersion,
    s = _ref0.globalOmit;
  var a = ut(e);
  var _iterator18 = _createForOfIteratorHelper(t),
    _step18;
  try {
    for (_iterator18.s(); !(_step18 = _iterator18.n()).done;) {
      var h = _step18.value;
      Sr(h, a, s);
    }
  } catch (err) {
    _iterator18.e(err);
  } finally {
    _iterator18.f();
  }
  var _Nr = Nr(a, r),
    l = _Nr.message,
    d = _Nr.args,
    g = Cr({
      message: l,
      callsite: n,
      originalMethod: i,
      showColors: r === "pretty",
      callArguments: d
    });
  throw new ee(g, {
    clientVersion: o
  });
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function Ee(e) {
  return e.replace(/^./, function (t) {
    return t.toLowerCase();
  });
}
f();
u();
c();
p();
m();
function Lo(e, t, r) {
  var n = Ee(r);
  return !t.result || !(t.result.$allModels || t.result[n]) ? e : tc(_objectSpread(_objectSpread(_objectSpread({}, e), Fo(t.name, e, t.result.$allModels)), Fo(t.name, e, t.result[n])));
}
function tc(e) {
  var t = new ge(),
    _r4 = function r(n, i) {
      return t.getOrCreate(n, function () {
        return i.has(n) ? [n] : (i.add(n), e[n] ? e[n].needs.flatMap(function (o) {
          return _r4(o, i);
        }) : [n]);
      });
    };
  return gr(e, function (n) {
    return _objectSpread(_objectSpread({}, n), {}, {
      needs: _r4(n.name, new Set())
    });
  });
}
function Fo(e, t, r) {
  return r ? gr(r, function (_ref1, o) {
    var n = _ref1.needs,
      i = _ref1.compute;
    return {
      name: o,
      needs: n ? Object.keys(n).filter(function (s) {
        return n[s];
      }) : [],
      compute: rc(t, o, i)
    };
  }) : {};
}
function rc(e, t, r) {
  var _e$t;
  var n = e === null || e === void 0 || (_e$t = e[t]) === null || _e$t === void 0 ? void 0 : _e$t.compute;
  return n ? function (i) {
    return r(_objectSpread(_objectSpread({}, i), {}, _defineProperty({}, t, n(i))));
  } : r;
}
function Uo(e, t) {
  if (!t) return e;
  var r = _objectSpread({}, e);
  for (var _i5 = 0, _Object$values = Object.values(t); _i5 < _Object$values.length; _i5++) {
    var n = _Object$values[_i5];
    if (e[n.name]) {
      var _iterator19 = _createForOfIteratorHelper(n.needs),
        _step19;
      try {
        for (_iterator19.s(); !(_step19 = _iterator19.n()).done;) {
          var i = _step19.value;
          r[i] = !0;
        }
      } catch (err) {
        _iterator19.e(err);
      } finally {
        _iterator19.f();
      }
    }
  }
  return r;
}
function Bo(e, t) {
  if (!t) return e;
  var r = _objectSpread({}, e);
  for (var _i6 = 0, _Object$values2 = Object.values(t); _i6 < _Object$values2.length; _i6++) {
    var n = _Object$values2[_i6];
    if (!e[n.name]) {
      var _iterator20 = _createForOfIteratorHelper(n.needs),
        _step20;
      try {
        for (_iterator20.s(); !(_step20 = _iterator20.n()).done;) {
          var i = _step20.value;
          delete r[i];
        }
      } catch (err) {
        _iterator20.e(err);
      } finally {
        _iterator20.f();
      }
    }
  }
  return r;
}
var Lr = /*#__PURE__*/function () {
    function Lr(_t4, _r5) {
      var _this15 = this;
      _classCallCheck(this, Lr);
      _defineProperty(this, "computedFieldsCache", new ge());
      _defineProperty(this, "modelExtensionsCache", new ge());
      _defineProperty(this, "queryCallbacksCache", new ge());
      _defineProperty(this, "clientExtensions", At(function () {
        var _this15$previous, _this15$previous2;
        return _this15.extension.client ? _objectSpread(_objectSpread({}, (_this15$previous = _this15.previous) === null || _this15$previous === void 0 ? void 0 : _this15$previous.getAllClientExtensions()), _this15.extension.client) : (_this15$previous2 = _this15.previous) === null || _this15$previous2 === void 0 ? void 0 : _this15$previous2.getAllClientExtensions();
      }));
      _defineProperty(this, "batchCallbacks", At(function () {
        var _this15$previous$getA, _this15$previous3, _this15$extension$que;
        var t = (_this15$previous$getA = (_this15$previous3 = _this15.previous) === null || _this15$previous3 === void 0 ? void 0 : _this15$previous3.getAllBatchQueryCallbacks()) !== null && _this15$previous$getA !== void 0 ? _this15$previous$getA : [],
          r = (_this15$extension$que = _this15.extension.query) === null || _this15$extension$que === void 0 ? void 0 : _this15$extension$que.$__internalBatch;
        return r ? t.concat(r) : t;
      }));
      this.extension = _t4;
      this.previous = _r5;
    }
    return _createClass(Lr, [{
      key: "getAllComputedFields",
      value: function getAllComputedFields(t) {
        var _this16 = this;
        return this.computedFieldsCache.getOrCreate(t, function () {
          var _this16$previous;
          return Lo((_this16$previous = _this16.previous) === null || _this16$previous === void 0 ? void 0 : _this16$previous.getAllComputedFields(t), _this16.extension, t);
        });
      }
    }, {
      key: "getAllClientExtensions",
      value: function getAllClientExtensions() {
        return this.clientExtensions.get();
      }
    }, {
      key: "getAllModelExtensions",
      value: function getAllModelExtensions(t) {
        var _this17 = this;
        return this.modelExtensionsCache.getOrCreate(t, function () {
          var _this17$previous, _this17$previous2;
          var r = Ee(t);
          return !_this17.extension.model || !(_this17.extension.model[r] || _this17.extension.model.$allModels) ? (_this17$previous = _this17.previous) === null || _this17$previous === void 0 ? void 0 : _this17$previous.getAllModelExtensions(t) : _objectSpread(_objectSpread(_objectSpread({}, (_this17$previous2 = _this17.previous) === null || _this17$previous2 === void 0 ? void 0 : _this17$previous2.getAllModelExtensions(t)), _this17.extension.model.$allModels), _this17.extension.model[r]);
        });
      }
    }, {
      key: "getAllQueryCallbacks",
      value: function getAllQueryCallbacks(t, r) {
        var _this18 = this;
        return this.queryCallbacksCache.getOrCreate("".concat(t, ":").concat(r), function () {
          var _this18$previous$getA, _this18$previous;
          var n = (_this18$previous$getA = (_this18$previous = _this18.previous) === null || _this18$previous === void 0 ? void 0 : _this18$previous.getAllQueryCallbacks(t, r)) !== null && _this18$previous$getA !== void 0 ? _this18$previous$getA : [],
            i = [],
            o = _this18.extension.query;
          return !o || !(o[t] || o.$allModels || o[r] || o.$allOperations) ? n : (o[t] !== void 0 && (o[t][r] !== void 0 && i.push(o[t][r]), o[t].$allOperations !== void 0 && i.push(o[t].$allOperations)), t !== "$none" && o.$allModels !== void 0 && (o.$allModels[r] !== void 0 && i.push(o.$allModels[r]), o.$allModels.$allOperations !== void 0 && i.push(o.$allModels.$allOperations)), o[r] !== void 0 && i.push(o[r]), o.$allOperations !== void 0 && i.push(o.$allOperations), n.concat(i));
        });
      }
    }, {
      key: "getAllBatchQueryCallbacks",
      value: function getAllBatchQueryCallbacks() {
        return this.batchCallbacks.get();
      }
    }]);
  }(),
  ct = /*#__PURE__*/function () {
    function e(t) {
      _classCallCheck(this, e);
      this.head = t;
    }
    return _createClass(e, [{
      key: "isEmpty",
      value: function isEmpty() {
        return this.head === void 0;
      }
    }, {
      key: "append",
      value: function append(t) {
        return new e(new Lr(t, this.head));
      }
    }, {
      key: "getAllComputedFields",
      value: function getAllComputedFields(t) {
        var _this$head;
        return (_this$head = this.head) === null || _this$head === void 0 ? void 0 : _this$head.getAllComputedFields(t);
      }
    }, {
      key: "getAllClientExtensions",
      value: function getAllClientExtensions() {
        var _this$head2;
        return (_this$head2 = this.head) === null || _this$head2 === void 0 ? void 0 : _this$head2.getAllClientExtensions();
      }
    }, {
      key: "getAllModelExtensions",
      value: function getAllModelExtensions(t) {
        var _this$head3;
        return (_this$head3 = this.head) === null || _this$head3 === void 0 ? void 0 : _this$head3.getAllModelExtensions(t);
      }
    }, {
      key: "getAllQueryCallbacks",
      value: function getAllQueryCallbacks(t, r) {
        var _this$head$getAllQuer, _this$head4;
        return (_this$head$getAllQuer = (_this$head4 = this.head) === null || _this$head4 === void 0 ? void 0 : _this$head4.getAllQueryCallbacks(t, r)) !== null && _this$head$getAllQuer !== void 0 ? _this$head$getAllQuer : [];
      }
    }, {
      key: "getAllBatchQueryCallbacks",
      value: function getAllBatchQueryCallbacks() {
        var _this$head$getAllBatc, _this$head5;
        return (_this$head$getAllBatc = (_this$head5 = this.head) === null || _this$head5 === void 0 ? void 0 : _this$head5.getAllBatchQueryCallbacks()) !== null && _this$head$getAllBatc !== void 0 ? _this$head$getAllBatc : [];
      }
    }], [{
      key: "empty",
      value: function empty() {
        return new e();
      }
    }, {
      key: "single",
      value: function single(t) {
        return new e(new Lr(t));
      }
    }]);
  }();
f();
u();
c();
p();
m();
var Ur = /*#__PURE__*/_createClass(function Ur(t) {
  _classCallCheck(this, Ur);
  this.name = t;
});
function qo(e) {
  return e instanceof Ur;
}
function nc(e) {
  return new Ur(e);
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Vo = Symbol(),
  Nt = /*#__PURE__*/function () {
    function Nt(t) {
      _classCallCheck(this, Nt);
      if (t !== Vo) throw new Error("Skip instance can not be constructed directly");
    }
    return _createClass(Nt, [{
      key: "ifUndefined",
      value: function ifUndefined(t) {
        return t === void 0 ? _n : t;
      }
    }]);
  }(),
  _n = exports.skip = new Nt(Vo);
function be(e) {
  return e instanceof Nt;
}
var ic = {
    findUnique: "findUnique",
    findUniqueOrThrow: "findUniqueOrThrow",
    findFirst: "findFirst",
    findFirstOrThrow: "findFirstOrThrow",
    findMany: "findMany",
    count: "aggregate",
    create: "createOne",
    createMany: "createMany",
    createManyAndReturn: "createManyAndReturn",
    update: "updateOne",
    updateMany: "updateMany",
    updateManyAndReturn: "updateManyAndReturn",
    upsert: "upsertOne",
    "delete": "deleteOne",
    deleteMany: "deleteMany",
    executeRaw: "executeRaw",
    queryRaw: "queryRaw",
    aggregate: "aggregate",
    groupBy: "groupBy",
    runCommandRaw: "runCommandRaw",
    findRaw: "findRaw",
    aggregateRaw: "aggregateRaw"
  },
  $o = "explicitly `undefined` values are not allowed";
function Fn(_ref10) {
  var e = _ref10.modelName,
    t = _ref10.action,
    r = _ref10.args,
    n = _ref10.runtimeDataModel,
    _ref10$extensions = _ref10.extensions,
    i = _ref10$extensions === void 0 ? ct.empty() : _ref10$extensions,
    o = _ref10.callsite,
    s = _ref10.clientMethod,
    a = _ref10.errorFormat,
    l = _ref10.clientVersion,
    d = _ref10.previewFeatures,
    g = _ref10.globalOmit;
  var h = new Nn({
    runtimeDataModel: n,
    modelName: e,
    action: t,
    rootArgs: r,
    callsite: o,
    extensions: i,
    selectionPath: [],
    argumentPath: [],
    originalMethod: s,
    errorFormat: a,
    clientVersion: l,
    previewFeatures: d,
    globalOmit: g
  });
  return {
    modelName: e,
    action: ic[t],
    query: Ft(r, h)
  };
}
function Ft() {
  var _ref11 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    e = _ref11.select,
    t = _ref11.include,
    r = _objectWithoutProperties(_ref11, _excluded2);
  var n = arguments.length > 1 ? arguments[1] : undefined;
  var i = r.omit;
  return delete r.omit, {
    arguments: Go(r, n),
    selection: oc(e, t, i, n)
  };
}
function oc(e, t, r, n) {
  return e ? (t ? n.throwValidationError({
    kind: "MutuallyExclusiveFields",
    firstField: "include",
    secondField: "select",
    selectionPath: n.getSelectionPath()
  }) : r && n.throwValidationError({
    kind: "MutuallyExclusiveFields",
    firstField: "omit",
    secondField: "select",
    selectionPath: n.getSelectionPath()
  }), uc(e, n)) : sc(n, t, r);
}
function sc(e, t, r) {
  var n = {};
  return e.modelOrType && !e.isRawAction() && (n.$composites = !0, n.$scalars = !0), t && ac(n, t, e), lc(n, r, e), n;
}
function ac(e, t, r) {
  for (var _i7 = 0, _Object$entries2 = Object.entries(t); _i7 < _Object$entries2.length; _i7++) {
    var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i7], 2),
      n = _Object$entries2$_i[0],
      i = _Object$entries2$_i[1];
    if (be(i)) continue;
    var o = r.nestSelection(n);
    if (Ln(i, o), i === !1 || i === void 0) {
      e[n] = !1;
      continue;
    }
    var s = r.findField(n);
    if (s && s.kind !== "object" && r.throwValidationError({
      kind: "IncludeOnScalar",
      selectionPath: r.getSelectionPath().concat(n),
      outputType: r.getOutputTypeDescription()
    }), s) {
      e[n] = Ft(i === !0 ? {} : i, o);
      continue;
    }
    if (i === !0) {
      e[n] = !0;
      continue;
    }
    e[n] = Ft(i, o);
  }
}
function lc(e, t, r) {
  var n = r.getComputedFields(),
    i = _objectSpread(_objectSpread({}, r.getGlobalOmit()), t),
    o = Bo(i, n);
  for (var _i8 = 0, _Object$entries3 = Object.entries(o); _i8 < _Object$entries3.length; _i8++) {
    var _Object$entries3$_i = _slicedToArray(_Object$entries3[_i8], 2),
      s = _Object$entries3$_i[0],
      a = _Object$entries3$_i[1];
    if (be(a)) continue;
    Ln(a, r.nestSelection(s));
    var l = r.findField(s);
    (n === null || n === void 0 ? void 0 : n[s]) && !l || (e[s] = !a);
  }
}
function uc(e, t) {
  var r = {},
    n = t.getComputedFields(),
    i = Uo(e, n);
  for (var _i9 = 0, _Object$entries4 = Object.entries(i); _i9 < _Object$entries4.length; _i9++) {
    var _Object$entries4$_i = _slicedToArray(_Object$entries4[_i9], 2),
      o = _Object$entries4$_i[0],
      s = _Object$entries4$_i[1];
    if (be(s)) continue;
    var a = t.nestSelection(o);
    Ln(s, a);
    var l = t.findField(o);
    if (!(n !== null && n !== void 0 && n[o] && !l)) {
      if (s === !1 || s === void 0 || be(s)) {
        r[o] = !1;
        continue;
      }
      if (s === !0) {
        (l === null || l === void 0 ? void 0 : l.kind) === "object" ? r[o] = Ft({}, a) : r[o] = !0;
        continue;
      }
      r[o] = Ft(s, a);
    }
  }
  return r;
}
function jo(e, t) {
  if (e === null) return null;
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return e;
  if (typeof e == "bigint") return {
    $type: "BigInt",
    value: String(e)
  };
  if (Xe(e)) {
    if (yr(e)) return {
      $type: "DateTime",
      value: e.toISOString()
    };
    t.throwValidationError({
      kind: "InvalidArgumentValue",
      selectionPath: t.getSelectionPath(),
      argumentPath: t.getArgumentPath(),
      argument: {
        name: t.getArgumentName(),
        typeNames: ["Date"]
      },
      underlyingError: "Provided Date object is invalid"
    });
  }
  if (qo(e)) return {
    $type: "Param",
    value: e.name
  };
  if (lt(e)) return {
    $type: "FieldRef",
    value: {
      _ref: e.name,
      _container: e.modelName
    }
  };
  if (Array.isArray(e)) return cc(e, t);
  if (ArrayBuffer.isView(e)) {
    var r = e.buffer,
      n = e.byteOffset,
      i = e.byteLength;
    return {
      $type: "Bytes",
      value: w.Buffer.from(r, n, i).toString("base64")
    };
  }
  if (pc(e)) return e.values;
  if (rt(e)) return {
    $type: "Decimal",
    value: e.toFixed()
  };
  if (e instanceof Te) {
    if (e !== kn.instances[e._getName()]) throw new Error("Invalid ObjectEnumValue");
    return {
      $type: "Enum",
      value: e._getName()
    };
  }
  if (mc(e)) return e.toJSON();
  if (_typeof(e) == "object") return Go(e, t);
  t.throwValidationError({
    kind: "InvalidArgumentValue",
    selectionPath: t.getSelectionPath(),
    argumentPath: t.getArgumentPath(),
    argument: {
      name: t.getArgumentName(),
      typeNames: []
    },
    underlyingError: "We could not serialize ".concat(Object.prototype.toString.call(e), " value. Serialize the object to JSON or implement a \".toJSON()\" method on it")
  });
}
function Go(e, t) {
  if (e.$type) return {
    $type: "Raw",
    value: e
  };
  var r = {};
  for (var n in e) {
    var i = e[n],
      o = t.nestArgument(n);
    be(i) || (i !== void 0 ? r[n] = jo(i, o) : t.isPreviewFeatureOn("strictUndefinedChecks") && t.throwValidationError({
      kind: "InvalidArgumentValue",
      argumentPath: o.getArgumentPath(),
      selectionPath: t.getSelectionPath(),
      argument: {
        name: t.getArgumentName(),
        typeNames: []
      },
      underlyingError: $o
    }));
  }
  return r;
}
function cc(e, t) {
  var r = [];
  for (var n = 0; n < e.length; n++) {
    var i = t.nestArgument(String(n)),
      o = e[n];
    if (o === void 0 || be(o)) {
      var s = o === void 0 ? "undefined" : "Prisma.skip";
      t.throwValidationError({
        kind: "InvalidArgumentValue",
        selectionPath: i.getSelectionPath(),
        argumentPath: i.getArgumentPath(),
        argument: {
          name: "".concat(t.getArgumentName(), "[").concat(n, "]"),
          typeNames: []
        },
        underlyingError: "Can not use `".concat(s, "` value within array. Use `null` or filter out `").concat(s, "` values")
      });
    }
    r.push(jo(o, i));
  }
  return r;
}
function pc(e) {
  return _typeof(e) == "object" && e !== null && e.__prismaRawParameters__ === !0;
}
function mc(e) {
  return _typeof(e) == "object" && e !== null && typeof e.toJSON == "function";
}
function Ln(e, t) {
  e === void 0 && t.isPreviewFeatureOn("strictUndefinedChecks") && t.throwValidationError({
    kind: "InvalidSelectionValue",
    selectionPath: t.getSelectionPath(),
    underlyingError: $o
  });
}
var Nn = /*#__PURE__*/function () {
  function e(t) {
    var _this$params$runtimeD;
    _classCallCheck(this, e);
    _defineProperty(this, "modelOrType", void 0);
    this.params = t;
    this.params.modelName && (this.modelOrType = (_this$params$runtimeD = this.params.runtimeDataModel.models[this.params.modelName]) !== null && _this$params$runtimeD !== void 0 ? _this$params$runtimeD : this.params.runtimeDataModel.types[this.params.modelName]);
  }
  return _createClass(e, [{
    key: "throwValidationError",
    value: function throwValidationError(t) {
      var _this$params$rootArgs;
      Fr({
        errors: [t],
        originalMethod: this.params.originalMethod,
        args: (_this$params$rootArgs = this.params.rootArgs) !== null && _this$params$rootArgs !== void 0 ? _this$params$rootArgs : {},
        callsite: this.params.callsite,
        errorFormat: this.params.errorFormat,
        clientVersion: this.params.clientVersion,
        globalOmit: this.params.globalOmit
      });
    }
  }, {
    key: "getSelectionPath",
    value: function getSelectionPath() {
      return this.params.selectionPath;
    }
  }, {
    key: "getArgumentPath",
    value: function getArgumentPath() {
      return this.params.argumentPath;
    }
  }, {
    key: "getArgumentName",
    value: function getArgumentName() {
      return this.params.argumentPath[this.params.argumentPath.length - 1];
    }
  }, {
    key: "getOutputTypeDescription",
    value: function getOutputTypeDescription() {
      if (!(!this.params.modelName || !this.modelOrType)) return {
        name: this.params.modelName,
        fields: this.modelOrType.fields.map(function (t) {
          return {
            name: t.name,
            typeName: "boolean",
            isRelation: t.kind === "object"
          };
        })
      };
    }
  }, {
    key: "isRawAction",
    value: function isRawAction() {
      return ["executeRaw", "queryRaw", "runCommandRaw", "findRaw", "aggregateRaw"].includes(this.params.action);
    }
  }, {
    key: "isPreviewFeatureOn",
    value: function isPreviewFeatureOn(t) {
      return this.params.previewFeatures.includes(t);
    }
  }, {
    key: "getComputedFields",
    value: function getComputedFields() {
      if (this.params.modelName) return this.params.extensions.getAllComputedFields(this.params.modelName);
    }
  }, {
    key: "findField",
    value: function findField(t) {
      var _this$modelOrType;
      return (_this$modelOrType = this.modelOrType) === null || _this$modelOrType === void 0 ? void 0 : _this$modelOrType.fields.find(function (r) {
        return r.name === t;
      });
    }
  }, {
    key: "nestSelection",
    value: function nestSelection(t) {
      var r = this.findField(t),
        n = (r === null || r === void 0 ? void 0 : r.kind) === "object" ? r.type : void 0;
      return new e(_objectSpread(_objectSpread({}, this.params), {}, {
        modelName: n,
        selectionPath: this.params.selectionPath.concat(t)
      }));
    }
  }, {
    key: "getGlobalOmit",
    value: function getGlobalOmit() {
      var _this$params$globalOm, _this$params$globalOm2;
      return this.params.modelName && this.shouldApplyGlobalOmit() ? (_this$params$globalOm = (_this$params$globalOm2 = this.params.globalOmit) === null || _this$params$globalOm2 === void 0 ? void 0 : _this$params$globalOm2[Se(this.params.modelName)]) !== null && _this$params$globalOm !== void 0 ? _this$params$globalOm : {} : {};
    }
  }, {
    key: "shouldApplyGlobalOmit",
    value: function shouldApplyGlobalOmit() {
      switch (this.params.action) {
        case "findFirst":
        case "findFirstOrThrow":
        case "findUniqueOrThrow":
        case "findMany":
        case "upsert":
        case "findUnique":
        case "createManyAndReturn":
        case "create":
        case "update":
        case "updateManyAndReturn":
        case "delete":
          return !0;
        case "executeRaw":
        case "aggregateRaw":
        case "runCommandRaw":
        case "findRaw":
        case "createMany":
        case "deleteMany":
        case "groupBy":
        case "updateMany":
        case "count":
        case "aggregate":
        case "queryRaw":
          return !1;
        default:
          Ue(this.params.action, "Unknown action");
      }
    }
  }, {
    key: "nestArgument",
    value: function nestArgument(t) {
      return new e(_objectSpread(_objectSpread({}, this.params), {}, {
        argumentPath: this.params.argumentPath.concat(t)
      }));
    }
  }]);
}();
f();
u();
c();
p();
m();
function Jo(e) {
  if (!e._hasPreviewFlag("metrics")) throw new ee("`metrics` preview feature must be enabled in order to access metrics API", {
    clientVersion: e._clientVersion
  });
}
var Lt = exports.MetricsClient = /*#__PURE__*/function () {
  function Lt(t) {
    _classCallCheck(this, Lt);
    _defineProperty(this, "_client", void 0);
    this._client = t;
  }
  return _createClass(Lt, [{
    key: "prometheus",
    value: function prometheus(t) {
      return Jo(this._client), this._client._engine.metrics(_objectSpread({
        format: "prometheus"
      }, t));
    }
  }, {
    key: "json",
    value: function json(t) {
      return Jo(this._client), this._client._engine.metrics(_objectSpread({
        format: "json"
      }, t));
    }
  }]);
}();
f();
u();
c();
p();
m();
function fc(e, t) {
  var r = At(function () {
    return dc(t);
  });
  Object.defineProperty(e, "dmmf", {
    get: function get() {
      return r.get();
    }
  });
}
function dc(e) {
  return {
    datamodel: {
      models: Un(e.models),
      enums: Un(e.enums),
      types: Un(e.types)
    }
  };
}
function Un(e) {
  return Object.entries(e).map(function (_ref12) {
    var _ref13 = _slicedToArray(_ref12, 2),
      t = _ref13[0],
      r = _ref13[1];
    return _objectSpread({
      name: t
    }, r);
  });
}
f();
u();
c();
p();
m();
var Bn = new WeakMap(),
  Br = "$$PrismaTypedSql",
  Ut = /*#__PURE__*/function () {
    function Ut(t, r) {
      _classCallCheck(this, Ut);
      Bn.set(this, {
        sql: t,
        values: r
      }), Object.defineProperty(this, Br, {
        value: Br
      });
    }
    return _createClass(Ut, [{
      key: "sql",
      get: function get() {
        return Bn.get(this).sql;
      }
    }, {
      key: "values",
      get: function get() {
        return Bn.get(this).values;
      }
    }]);
  }();
function gc(e) {
  return function () {
    for (var _len15 = arguments.length, t = new Array(_len15), _key15 = 0; _key15 < _len15; _key15++) {
      t[_key15] = arguments[_key15];
    }
    return new Ut(e, t);
  };
}
function qr(e) {
  return e != null && e[Br] === Br;
}
f();
u();
c();
p();
m();
var ua = Qe(gn());
f();
u();
c();
p();
m();
Qo();
Gi();
Hi();
f();
u();
c();
p();
m();
var ue = exports.Sql = /*#__PURE__*/function () {
  function e(t, r) {
    _classCallCheck(this, e);
    if (t.length - 1 !== r.length) throw t.length === 0 ? new TypeError("Expected at least 1 string") : new TypeError("Expected ".concat(t.length, " strings to have ").concat(t.length - 1, " values"));
    var n = r.reduce(function (s, a) {
      return s + (a instanceof e ? a.values.length : 1);
    }, 0);
    this.values = new Array(n), this.strings = new Array(n + 1), this.strings[0] = t[0];
    var i = 0,
      o = 0;
    for (; i < r.length;) {
      var s = r[i++],
        a = t[i];
      if (s instanceof e) {
        this.strings[o] += s.strings[0];
        var l = 0;
        for (; l < s.values.length;) this.values[o++] = s.values[l++], this.strings[o] = s.strings[l];
        this.strings[o] += a;
      } else this.values[o++] = s, this.strings[o] = a;
    }
  }
  return _createClass(e, [{
    key: "sql",
    get: function get() {
      var t = this.strings.length,
        r = 1,
        n = this.strings[0];
      for (; r < t;) n += "?".concat(this.strings[r++]);
      return n;
    }
  }, {
    key: "statement",
    get: function get() {
      var t = this.strings.length,
        r = 1,
        n = this.strings[0];
      for (; r < t;) n += ":".concat(r).concat(this.strings[r++]);
      return n;
    }
  }, {
    key: "text",
    get: function get() {
      var t = this.strings.length,
        r = 1,
        n = this.strings[0];
      for (; r < t;) n += "$".concat(r).concat(this.strings[r++]);
      return n;
    }
  }, {
    key: "inspect",
    value: function inspect() {
      return {
        sql: this.sql,
        statement: this.statement,
        text: this.text,
        values: this.values
      };
    }
  }]);
}();
function hc(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : ",";
  var r = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "";
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : "";
  if (e.length === 0) throw new TypeError("Expected `join([])` to be called with an array of multiple elements, but got an empty array");
  return new ue([r].concat(_toConsumableArray(Array(e.length - 1).fill(t)), [n]), e);
}
function Ko(e) {
  return new ue([e], []);
}
var yc = exports.empty = Ko("");
function Wo(e) {
  for (var _len16 = arguments.length, t = new Array(_len16 > 1 ? _len16 - 1 : 0), _key16 = 1; _key16 < _len16; _key16++) {
    t[_key16 - 1] = arguments[_key16];
  }
  return new ue(e, t);
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function Bt(e) {
  return {
    getKeys: function getKeys() {
      return Object.keys(e);
    },
    getPropertyValue: function getPropertyValue(t) {
      return e[t];
    }
  };
}
f();
u();
c();
p();
m();
function te(e, t) {
  return {
    getKeys: function getKeys() {
      return [e];
    },
    getPropertyValue: function getPropertyValue() {
      return t();
    }
  };
}
f();
u();
c();
p();
m();
function Be(e) {
  var t = new ge();
  return {
    getKeys: function getKeys() {
      return e.getKeys();
    },
    getPropertyValue: function getPropertyValue(r) {
      return t.getOrCreate(r, function () {
        return e.getPropertyValue(r);
      });
    },
    getPropertyDescriptor: function getPropertyDescriptor(r) {
      var _e$getPropertyDescrip;
      return (_e$getPropertyDescrip = e.getPropertyDescriptor) === null || _e$getPropertyDescrip === void 0 ? void 0 : _e$getPropertyDescrip.call(e, r);
    }
  };
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var $r = {
  enumerable: !0,
  configurable: !0,
  writable: !0
};
function jr(e) {
  var t = new Set(e);
  return {
    getPrototypeOf: function getPrototypeOf() {
      return Object.prototype;
    },
    getOwnPropertyDescriptor: function getOwnPropertyDescriptor() {
      return $r;
    },
    has: function has(r, n) {
      return t.has(n);
    },
    set: function set(r, n, i) {
      return t.add(n) && Reflect.set(r, n, i);
    },
    ownKeys: function ownKeys() {
      return _toConsumableArray(t);
    }
  };
}
var Ho = Symbol["for"]("nodejs.util.inspect.custom");
function me(e, t) {
  var r = wc(t),
    n = new Set(),
    i = new Proxy(e, {
      get: function get(o, s) {
        if (n.has(s)) return o[s];
        var a = r.get(s);
        return a ? a.getPropertyValue(s) : o[s];
      },
      has: function has(o, s) {
        var _a$has, _a$has2;
        if (n.has(s)) return !0;
        var a = r.get(s);
        return a ? (_a$has = (_a$has2 = a.has) === null || _a$has2 === void 0 ? void 0 : _a$has2.call(a, s)) !== null && _a$has !== void 0 ? _a$has : !0 : Reflect.has(o, s);
      },
      ownKeys: function ownKeys(o) {
        var s = zo(Reflect.ownKeys(o), r),
          a = zo(Array.from(r.keys()), r);
        return _toConsumableArray(new Set([].concat(_toConsumableArray(s), _toConsumableArray(a), _toConsumableArray(n))));
      },
      set: function set(o, s, a) {
        var _r$get, _r$get$getPropertyDes;
        return ((_r$get = r.get(s)) === null || _r$get === void 0 || (_r$get$getPropertyDes = _r$get.getPropertyDescriptor) === null || _r$get$getPropertyDes === void 0 || (_r$get$getPropertyDes = _r$get$getPropertyDes.call(_r$get, s)) === null || _r$get$getPropertyDes === void 0 ? void 0 : _r$get$getPropertyDes.writable) === !1 ? !1 : (n.add(s), Reflect.set(o, s, a));
      },
      getOwnPropertyDescriptor: function getOwnPropertyDescriptor(o, s) {
        var a = Reflect.getOwnPropertyDescriptor(o, s);
        if (a && !a.configurable) return a;
        var l = r.get(s);
        return l ? l.getPropertyDescriptor ? _objectSpread(_objectSpread({}, $r), l === null || l === void 0 ? void 0 : l.getPropertyDescriptor(s)) : $r : a;
      },
      defineProperty: function defineProperty(o, s, a) {
        return n.add(s), Reflect.defineProperty(o, s, a);
      },
      getPrototypeOf: function getPrototypeOf() {
        return Object.prototype;
      }
    });
  return i[Ho] = function () {
    var o = _objectSpread({}, this);
    return delete o[Ho], o;
  }, i;
}
function wc(e) {
  var t = new Map();
  var _iterator21 = _createForOfIteratorHelper(e),
    _step21;
  try {
    for (_iterator21.s(); !(_step21 = _iterator21.n()).done;) {
      var r = _step21.value;
      var n = r.getKeys();
      var _iterator22 = _createForOfIteratorHelper(n),
        _step22;
      try {
        for (_iterator22.s(); !(_step22 = _iterator22.n()).done;) {
          var i = _step22.value;
          t.set(i, r);
        }
      } catch (err) {
        _iterator22.e(err);
      } finally {
        _iterator22.f();
      }
    }
  } catch (err) {
    _iterator21.e(err);
  } finally {
    _iterator21.f();
  }
  return t;
}
function zo(e, t) {
  return e.filter(function (r) {
    var _t$get$has, _t$get, _t$get$has2;
    return (_t$get$has = (_t$get = t.get(r)) === null || _t$get === void 0 || (_t$get$has2 = _t$get.has) === null || _t$get$has2 === void 0 ? void 0 : _t$get$has2.call(_t$get, r)) !== null && _t$get$has !== void 0 ? _t$get$has : !0;
  });
}
f();
u();
c();
p();
m();
function pt(e) {
  return {
    getKeys: function getKeys() {
      return e;
    },
    has: function has() {
      return !1;
    },
    getPropertyValue: function getPropertyValue() {}
  };
}
f();
u();
c();
p();
m();
function Gr(e, t) {
  return {
    batch: e,
    transaction: (t === null || t === void 0 ? void 0 : t.kind) === "batch" ? {
      isolationLevel: t.options.isolationLevel
    } : void 0
  };
}
f();
u();
c();
p();
m();
function Yo(e) {
  if (e === void 0) return "";
  var t = ut(e);
  return new nt(0, {
    colors: kr
  }).write(t).toString();
}
f();
u();
c();
p();
m();
var Ec = "P2037";
function Jr(_ref14, r, n) {
  var e = _ref14.error,
    t = _ref14.user_facing_error;
  return t.error_code ? new se(bc(t, n), {
    code: t.error_code,
    clientVersion: r,
    meta: t.meta,
    batchRequestIdx: t.batch_request_idx
  }) : new ae(e, {
    clientVersion: r,
    batchRequestIdx: t.batch_request_idx
  });
}
function bc(e, t) {
  var r = e.message;
  return (t === "postgresql" || t === "postgres" || t === "mysql") && e.error_code === Ec && (r += "\nPrisma Accelerate has built-in connection pooling to prevent such errors: https://pris.ly/client/error-accelerate"), r;
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var qn = /*#__PURE__*/function () {
  function qn() {
    _classCallCheck(this, qn);
  }
  return _createClass(qn, [{
    key: "getLocation",
    value: function getLocation() {
      return null;
    }
  }]);
}();
function Ne(e) {
  return typeof $EnabledCallSite == "function" && e !== "minimal" ? new $EnabledCallSite() : new qn();
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Zo = {
  _avg: !0,
  _count: !0,
  _sum: !0,
  _min: !0,
  _max: !0
};
function mt() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var t = Pc(e);
  return Object.entries(t).reduce(function (n, _ref15) {
    var _ref16 = _slicedToArray(_ref15, 2),
      i = _ref16[0],
      o = _ref16[1];
    return Zo[i] !== void 0 ? n.select[i] = {
      select: o
    } : n[i] = o, n;
  }, {
    select: {}
  });
}
function Pc() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return typeof e._count == "boolean" ? _objectSpread(_objectSpread({}, e), {}, {
    _count: {
      _all: e._count
    }
  }) : e;
}
function Qr() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return function (t) {
    return typeof e._count == "boolean" && (t._count = t._count._all), t;
  };
}
function Xo(e, t) {
  var r = Qr(e);
  return t({
    action: "aggregate",
    unpacker: r,
    argsMapper: mt
  })(e);
}
f();
u();
c();
p();
m();
function vc() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var t = e.select,
    r = _objectWithoutProperties(e, _excluded3);
  return _typeof(t) == "object" ? mt(_objectSpread(_objectSpread({}, r), {}, {
    _count: t
  })) : mt(_objectSpread(_objectSpread({}, r), {}, {
    _count: {
      _all: !0
    }
  }));
}
function Tc() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return _typeof(e.select) == "object" ? function (t) {
    return Qr(e)(t)._count;
  } : function (t) {
    return Qr(e)(t)._count._all;
  };
}
function es(e, t) {
  return t({
    action: "count",
    unpacker: Tc(e),
    argsMapper: vc
  })(e);
}
f();
u();
c();
p();
m();
function Ac() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var t = mt(e);
  if (Array.isArray(t.by)) {
    var _iterator23 = _createForOfIteratorHelper(t.by),
      _step23;
    try {
      for (_iterator23.s(); !(_step23 = _iterator23.n()).done;) {
        var r = _step23.value;
        typeof r == "string" && (t.select[r] = !0);
      }
    } catch (err) {
      _iterator23.e(err);
    } finally {
      _iterator23.f();
    }
  } else typeof t.by == "string" && (t.select[t.by] = !0);
  return t;
}
function Rc() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  return function (t) {
    return typeof (e === null || e === void 0 ? void 0 : e._count) == "boolean" && t.forEach(function (r) {
      r._count = r._count._all;
    }), t;
  };
}
function ts(e, t) {
  return t({
    action: "groupBy",
    unpacker: Rc(e),
    argsMapper: Ac
  })(e);
}
function rs(e, t, r) {
  if (t === "aggregate") return function (n) {
    return Xo(n, r);
  };
  if (t === "count") return function (n) {
    return es(n, r);
  };
  if (t === "groupBy") return function (n) {
    return ts(n, r);
  };
}
f();
u();
c();
p();
m();
function ns(e, t) {
  var r = t.fields.filter(function (i) {
      return !i.relationName;
    }),
    n = no(r, "name");
  return new Proxy({}, _objectSpread({
    get: function get(i, o) {
      if (o in i || _typeof(o) == "symbol") return i[o];
      var s = n[o];
      if (s) return new Ot(e, o, s.type, s.isList, s.kind === "enum");
    }
  }, jr(Object.keys(n))));
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var is = function is(e) {
    return Array.isArray(e) ? e : e.split(".");
  },
  Vn = function Vn(e, t) {
    return is(t).reduce(function (r, n) {
      return r && r[n];
    }, e);
  },
  os = function os(e, t, r) {
    return is(t).reduceRight(function (n, i, o, s) {
      return Object.assign({}, Vn(e, s.slice(0, o)), _defineProperty({}, i, n));
    }, r);
  };
function Cc(e, t) {
  return e === void 0 || t === void 0 ? [] : [].concat(_toConsumableArray(t), ["select", e]);
}
function Sc(e, t, r) {
  return t === void 0 ? e !== null && e !== void 0 ? e : {} : os(t, r, e || !0);
}
function $n(e, t, r, n, i, o) {
  var a = e._runtimeDataModel.models[t].fields.reduce(function (l, d) {
    return _objectSpread(_objectSpread({}, l), {}, _defineProperty({}, d.name, d));
  }, {});
  return function (l) {
    var d = Ne(e._errorFormat),
      g = Cc(n, i),
      h = Sc(l, o, g),
      T = r({
        dataPath: g,
        callsite: d
      })(h),
      I = Ic(e, t);
    return new Proxy(T, _objectSpread({
      get: function get(S, C) {
        if (!I.includes(C)) return S[C];
        var F = [a[C].type, r, C],
          B = [g, h];
        return $n.apply(void 0, [e].concat(F, B));
      }
    }, jr([].concat(_toConsumableArray(I), _toConsumableArray(Object.getOwnPropertyNames(T))))));
  };
}
function Ic(e, t) {
  return e._runtimeDataModel.models[t].fields.filter(function (r) {
    return r.kind === "object";
  }).map(function (r) {
    return r.name;
  });
}
var Oc = ["findUnique", "findUniqueOrThrow", "findFirst", "findFirstOrThrow", "create", "update", "upsert", "delete"],
  kc = ["aggregate", "count", "groupBy"];
function jn(e, t) {
  var _e$_extensions$getAll;
  var r = (_e$_extensions$getAll = e._extensions.getAllModelExtensions(t)) !== null && _e$_extensions$getAll !== void 0 ? _e$_extensions$getAll : {},
    n = [Dc(e, t), _c(e, t), Bt(r), te("name", function () {
      return t;
    }), te("$name", function () {
      return t;
    }), te("$parent", function () {
      return e._appliedParent;
    })];
  return me({}, n);
}
function Dc(e, t) {
  var r = Ee(t),
    n = Object.keys(Ct).concat("count");
  return {
    getKeys: function getKeys() {
      return n;
    },
    getPropertyValue: function getPropertyValue(i) {
      var o = i,
        s = function s(a) {
          return function (l) {
            var d = Ne(e._errorFormat);
            return e._createPrismaPromise(function (g) {
              var h = {
                args: l,
                dataPath: [],
                action: o,
                model: t,
                clientMethod: "".concat(r, ".").concat(i),
                jsModelName: r,
                transaction: g,
                callsite: d
              };
              return e._request(_objectSpread(_objectSpread({}, h), a));
            }, {
              action: o,
              args: l,
              model: t
            });
          };
        };
      return Oc.includes(o) ? $n(e, t, s) : Mc(i) ? rs(e, i, s) : s({});
    }
  };
}
function Mc(e) {
  return kc.includes(e);
}
function _c(e, t) {
  return Be(te("fields", function () {
    var r = e._runtimeDataModel.models[t];
    return ns(t, r);
  }));
}
f();
u();
c();
p();
m();
function ss(e) {
  return e.replace(/^./, function (t) {
    return t.toUpperCase();
  });
}
var Gn = Symbol();
function qt(e) {
  var t = [Nc(e), Fc(e), te(Gn, function () {
      return e;
    }), te("$parent", function () {
      return e._appliedParent;
    })],
    r = e._extensions.getAllClientExtensions();
  return r && t.push(Bt(r)), me(e, t);
}
function Nc(e) {
  var t = Object.getPrototypeOf(e._originalClient),
    r = _toConsumableArray(new Set(Object.getOwnPropertyNames(t)));
  return {
    getKeys: function getKeys() {
      return r;
    },
    getPropertyValue: function getPropertyValue(n) {
      return e[n];
    }
  };
}
function Fc(e) {
  var t = Object.keys(e._runtimeDataModel.models),
    r = t.map(Ee),
    n = _toConsumableArray(new Set(t.concat(r)));
  return Be({
    getKeys: function getKeys() {
      return n;
    },
    getPropertyValue: function getPropertyValue(i) {
      var o = ss(i);
      if (e._runtimeDataModel.models[o] !== void 0) return jn(e, o);
      if (e._runtimeDataModel.models[i] !== void 0) return jn(e, i);
    },
    getPropertyDescriptor: function getPropertyDescriptor(i) {
      if (!r.includes(i)) return {
        enumerable: !1
      };
    }
  });
}
function as(e) {
  return e[Gn] ? e[Gn] : e;
}
function ls(e) {
  var _e$client;
  if (typeof e == "function") return e(this);
  if ((_e$client = e.client) !== null && _e$client !== void 0 && _e$client.__AccelerateEngine) {
    var r = e.client.__AccelerateEngine;
    this._originalClient._engine = new r(this._originalClient._accelerateEngineConfig);
  }
  var t = Object.create(this._originalClient, {
    _extensions: {
      value: this._extensions.append(e)
    },
    _appliedParent: {
      value: this,
      configurable: !0
    },
    $on: {
      value: void 0
    }
  });
  return qt(t);
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function us(_ref17) {
  var e = _ref17.result,
    t = _ref17.modelName,
    r = _ref17.select,
    n = _ref17.omit,
    i = _ref17.extensions;
  var o = i.getAllComputedFields(t);
  if (!o) return e;
  var s = [],
    a = [];
  for (var _i0 = 0, _Object$values3 = Object.values(o); _i0 < _Object$values3.length; _i0++) {
    var l = _Object$values3[_i0];
    if (n) {
      if (n[l.name]) continue;
      var d = l.needs.filter(function (g) {
        return n[g];
      });
      d.length > 0 && a.push(pt(d));
    } else if (r) {
      if (!r[l.name]) continue;
      var _d = l.needs.filter(function (g) {
        return !r[g];
      });
      _d.length > 0 && a.push(pt(_d));
    }
    Lc(e, l.needs) && s.push(Uc(l, me(e, s)));
  }
  return s.length > 0 || a.length > 0 ? me(e, [].concat(s, a)) : e;
}
function Lc(e, t) {
  return t.every(function (r) {
    return bn(e, r);
  });
}
function Uc(e, t) {
  return Be(te(e.name, function () {
    return e.compute(t);
  }));
}
f();
u();
c();
p();
m();
function Kr(_ref18) {
  var _e1;
  var e = _ref18.visitor,
    t = _ref18.result,
    r = _ref18.args,
    n = _ref18.runtimeDataModel,
    i = _ref18.modelName;
  if (Array.isArray(t)) {
    for (var s = 0; s < t.length; s++) t[s] = Kr({
      result: t[s],
      args: r,
      modelName: i,
      runtimeDataModel: n,
      visitor: e
    });
    return t;
  }
  var o = (_e1 = e(t, i, r)) !== null && _e1 !== void 0 ? _e1 : t;
  return r.include && cs({
    includeOrSelect: r.include,
    result: o,
    parentModelName: i,
    runtimeDataModel: n,
    visitor: e
  }), r.select && cs({
    includeOrSelect: r.select,
    result: o,
    parentModelName: i,
    runtimeDataModel: n,
    visitor: e
  }), o;
}
function cs(_ref19) {
  var e = _ref19.includeOrSelect,
    t = _ref19.result,
    r = _ref19.parentModelName,
    n = _ref19.runtimeDataModel,
    i = _ref19.visitor;
  var _loop2 = function _loop2() {
      var _Object$entries5$_i = _slicedToArray(_Object$entries5[_i1], 2),
        o = _Object$entries5$_i[0],
        s = _Object$entries5$_i[1];
      if (!s || t[o] == null || be(s)) return 0; // continue
      var l = n.models[r].fields.find(function (g) {
        return g.name === o;
      });
      if (!l || l.kind !== "object" || !l.relationName) return 0; // continue
      var d = _typeof(s) == "object" ? s : {};
      t[o] = Kr({
        visitor: i,
        result: t[o],
        args: d,
        modelName: l.type,
        runtimeDataModel: n
      });
    },
    _ret;
  for (var _i1 = 0, _Object$entries5 = Object.entries(e); _i1 < _Object$entries5.length; _i1++) {
    _ret = _loop2();
    if (_ret === 0) continue;
  }
}
function ps(_ref20) {
  var e = _ref20.result,
    t = _ref20.modelName,
    r = _ref20.args,
    n = _ref20.extensions,
    i = _ref20.runtimeDataModel,
    o = _ref20.globalOmit;
  return n.isEmpty() || e == null || _typeof(e) != "object" || !i.models[t] ? e : Kr({
    result: e,
    args: r !== null && r !== void 0 ? r : {},
    modelName: t,
    runtimeDataModel: i,
    visitor: function visitor(a, l, d) {
      var g = Ee(l);
      return us({
        result: a,
        modelName: g,
        select: d.select,
        omit: d.select ? void 0 : _objectSpread(_objectSpread({}, o === null || o === void 0 ? void 0 : o[g]), d.omit),
        extensions: n
      });
    }
  });
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Bc = ["$connect", "$disconnect", "$on", "$transaction", "$extends"],
  ms = Bc;
function fs(e) {
  if (e instanceof ue) return qc(e);
  if (qr(e)) return Vc(e);
  if (Array.isArray(e)) {
    var r = [e[0]];
    for (var n = 1; n < e.length; n++) r[n] = Vt(e[n]);
    return r;
  }
  var t = {};
  for (var _r6 in e) t[_r6] = Vt(e[_r6]);
  return t;
}
function qc(e) {
  return new ue(e.strings, e.values);
}
function Vc(e) {
  return new Ut(e.sql, e.values);
}
function Vt(e) {
  if (_typeof(e) != "object" || e == null || e instanceof Te || lt(e)) return e;
  if (rt(e)) return new Me(e.toFixed());
  if (Xe(e)) return new Date(+e);
  if (ArrayBuffer.isView(e)) return e.slice(0);
  if (Array.isArray(e)) {
    var t = e.length,
      r;
    for (r = Array(t); t--;) r[t] = Vt(e[t]);
    return r;
  }
  if (_typeof(e) == "object") {
    var _t5 = {};
    for (var _r7 in e) _r7 === "__proto__" ? Object.defineProperty(_t5, _r7, {
      value: Vt(e[_r7]),
      configurable: !0,
      enumerable: !0,
      writable: !0
    }) : _t5[_r7] = Vt(e[_r7]);
    return _t5;
  }
  Ue(e, "Unknown value");
}
function gs(e, t, r) {
  var n = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : 0;
  return e._createPrismaPromise(function (i) {
    var _t$transaction, _t$args;
    var o = t.customDataProxyFetch;
    return "transaction" in t && i !== void 0 && (((_t$transaction = t.transaction) === null || _t$transaction === void 0 ? void 0 : _t$transaction.kind) === "batch" && t.transaction.lock.then(), t.transaction = i), n === r.length ? e._executeRequest(t) : r[n]({
      model: t.model,
      operation: t.model ? t.action : t.clientMethod,
      args: fs((_t$args = t.args) !== null && _t$args !== void 0 ? _t$args : {}),
      __internalParams: t,
      query: function query(s) {
        var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : t;
        var l = a.customDataProxyFetch;
        return a.customDataProxyFetch = Es(o, l), a.args = s, gs(e, a, r, n + 1);
      }
    });
  });
}
function hs(e, t) {
  var r = t.jsModelName,
    n = t.action,
    i = t.clientMethod,
    o = r ? n : i;
  if (e._extensions.isEmpty()) return e._executeRequest(t);
  var s = e._extensions.getAllQueryCallbacks(r !== null && r !== void 0 ? r : "$none", o);
  return gs(e, t, s);
}
function ys(e) {
  return function (t) {
    var r = {
        requests: t
      },
      n = t[0].extensions.getAllBatchQueryCallbacks();
    return n.length ? ws(r, n, 0, e) : e(r);
  };
}
function ws(e, t, r, n) {
  if (r === t.length) return n(e);
  var i = e.customDataProxyFetch,
    o = e.requests[0].transaction;
  return t[r]({
    args: {
      queries: e.requests.map(function (s) {
        return {
          model: s.modelName,
          operation: s.action,
          args: s.args
        };
      }),
      transaction: o ? {
        isolationLevel: o.kind === "batch" ? o.isolationLevel : void 0
      } : void 0
    },
    __internalParams: e,
    query: function query(s) {
      var a = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : e;
      var l = a.customDataProxyFetch;
      return a.customDataProxyFetch = Es(i, l), ws(a, t, r + 1, n);
    }
  });
}
var ds = function ds(e) {
  return e;
};
function Es() {
  var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : ds;
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : ds;
  return function (r) {
    return e(t(r));
  };
}
f();
u();
c();
p();
m();
var bs = Z("prisma:client"),
  xs = {
    Vercel: "vercel",
    "Netlify CI": "netlify"
  };
function Ps(_ref21) {
  var _n$output$fromEnvVar;
  var e = _ref21.postinstall,
    t = _ref21.ciName,
    r = _ref21.clientVersion,
    n = _ref21.generator;
  if (bs("checkPlatformCaching:postinstall", e), bs("checkPlatformCaching:ciName", t), e === !0 && !(n !== null && n !== void 0 && n.output && typeof ((_n$output$fromEnvVar = n.output.fromEnvVar) !== null && _n$output$fromEnvVar !== void 0 ? _n$output$fromEnvVar : n.output.value) == "string") && t && t in xs) {
    var i = "Prisma has detected that this project was built on ".concat(t, ", which caches dependencies. This leads to an outdated Prisma Client because Prisma's auto-generation isn't triggered. To fix this, make sure to run the `prisma generate` command during the build process.\n\nLearn how: https://pris.ly/d/").concat(xs[t], "-build");
    throw console.error(i), new Q(i, r);
  }
}
f();
u();
c();
p();
m();
function vs(e, t) {
  return e ? e.datasources ? e.datasources : e.datasourceUrl ? _defineProperty({}, t[0], {
    url: e.datasourceUrl
  }) : {} : {};
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function Ts(e, t) {
  throw new Error(t);
}
function $c(e) {
  return e !== null && _typeof(e) == "object" && typeof e.$type == "string";
}
function jc(e, t) {
  var r = {};
  for (var _i10 = 0, _Object$keys2 = Object.keys(e); _i10 < _Object$keys2.length; _i10++) {
    var n = _Object$keys2[_i10];
    r[n] = t(e[n], n);
  }
  return r;
}
function $t(e) {
  return e === null ? e : Array.isArray(e) ? e.map($t) : _typeof(e) == "object" ? $c(e) ? Gc(e) : e.constructor !== null && e.constructor.name !== "Object" ? e : jc(e, $t) : e;
}
function Gc(_ref23) {
  var e = _ref23.$type,
    t = _ref23.value;
  switch (e) {
    case "BigInt":
      return BigInt(t);
    case "Bytes":
      {
        var _w$Buffer$from = w.Buffer.from(t, "base64"),
          r = _w$Buffer$from.buffer,
          n = _w$Buffer$from.byteOffset,
          i = _w$Buffer$from.byteLength;
        return new Uint8Array(r, n, i);
      }
    case "DateTime":
      return new Date(t);
    case "Decimal":
      return new ve(t);
    case "Json":
      return JSON.parse(t);
    default:
      Ts(t, "Unknown tagged value");
  }
}
var As = "6.18.0";
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Qc = function Qc() {
    var _globalThis$process;
    return ((_globalThis$process = globalThis.process) === null || _globalThis$process === void 0 || (_globalThis$process = _globalThis$process.release) === null || _globalThis$process === void 0 ? void 0 : _globalThis$process.name) === "node";
  },
  Kc = function Kc() {
    var _globalThis$process2;
    return !!globalThis.Bun || !!((_globalThis$process2 = globalThis.process) !== null && _globalThis$process2 !== void 0 && (_globalThis$process2 = _globalThis$process2.versions) !== null && _globalThis$process2 !== void 0 && _globalThis$process2.bun);
  },
  Wc = function Wc() {
    return !!globalThis.Deno;
  },
  Hc = function Hc() {
    return _typeof(globalThis.Netlify) == "object";
  },
  zc = function zc() {
    return _typeof(globalThis.EdgeRuntime) == "object";
  },
  Yc = function Yc() {
    var _globalThis$navigator;
    return ((_globalThis$navigator = globalThis.navigator) === null || _globalThis$navigator === void 0 ? void 0 : _globalThis$navigator.userAgent) === "Cloudflare-Workers";
  };
function Zc() {
  var _flatMap$at;
  return (_flatMap$at = [[Hc, "netlify"], [zc, "edge-light"], [Yc, "workerd"], [Wc, "deno"], [Kc, "bun"], [Qc, "node"]].flatMap(function (r) {
    return r[0]() ? [r[1]] : [];
  }).at(0)) !== null && _flatMap$at !== void 0 ? _flatMap$at : "";
}
var Xc = {
  node: "Node.js",
  workerd: "Cloudflare Workers",
  deno: "Deno and Deno Deploy",
  netlify: "Netlify Edge Functions",
  "edge-light": "Edge Runtime (Vercel Edge Functions, Vercel Edge Middleware, Next.js (Pages Router) Edge API Routes, Next.js (App Router) Edge Route Handlers or Next.js Middleware)"
};
function Jn() {
  var e = Zc();
  return {
    id: e,
    prettyName: Xc[e] || e,
    isEdge: ["workerd", "deno", "netlify", "edge-light"].includes(e)
  };
}
function ft(_ref24) {
  var _e$o, _t$o;
  var e = _ref24.inlineDatasources,
    t = _ref24.overrideDatasources,
    r = _ref24.env,
    n = _ref24.clientVersion;
  var i,
    o = Object.keys(e)[0],
    s = (_e$o = e[o]) === null || _e$o === void 0 ? void 0 : _e$o.url,
    a = (_t$o = t[o]) === null || _t$o === void 0 ? void 0 : _t$o.url;
  if (o === void 0 ? i = void 0 : a ? i = a : s !== null && s !== void 0 && s.value ? i = s.value : (s === null || s === void 0 ? void 0 : s.fromEnvVar) && (i = r[s.fromEnvVar]), (s === null || s === void 0 ? void 0 : s.fromEnvVar) !== void 0 && i === void 0) throw Jn().id === "workerd" ? new Q("error: Environment variable not found: ".concat(s.fromEnvVar, ".\n\nIn Cloudflare module Workers, environment variables are available only in the Worker's `env` parameter of `fetch`.\nTo solve this, provide the connection string directly: https://pris.ly/d/cloudflare-datasource-url"), n) : new Q("error: Environment variable not found: ".concat(s.fromEnvVar, "."), n);
  if (i === void 0) throw new Q("error: Missing URL environment variable, value, or override.", n);
  return i;
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Wr = /*#__PURE__*/function (_Error6) {
  function Wr(t, r) {
    var _this19;
    _classCallCheck(this, Wr);
    _this19 = _callSuper(this, Wr, [t]), _defineProperty(_assertThisInitialized(_this19), "clientVersion", void 0), _defineProperty(_assertThisInitialized(_this19), "cause", void 0), _this19.clientVersion = r.clientVersion, _this19.cause = r.cause;
    return _this19;
  }
  _inherits(Wr, _Error6);
  return _createClass(Wr, [{
    key: Symbol.toStringTag,
    get: function get() {
      return this.name;
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(Error));
var ie = /*#__PURE__*/function (_Wr) {
  function ie(t, r) {
    var _r$isRetryable;
    var _this20;
    _classCallCheck(this, ie);
    _this20 = _callSuper(this, ie, [t, r]), _defineProperty(_assertThisInitialized(_this20), "isRetryable", void 0), _this20.isRetryable = (_r$isRetryable = r.isRetryable) !== null && _r$isRetryable !== void 0 ? _r$isRetryable : !0;
    return _this20;
  }
  _inherits(ie, _Wr);
  return _createClass(ie);
}(Wr);
f();
u();
c();
p();
m();
function U(e, t) {
  return _objectSpread(_objectSpread({}, e), {}, {
    isRetryable: t
  });
}
var qe = /*#__PURE__*/function (_ie) {
  function qe(t, r) {
    var _this21;
    _classCallCheck(this, qe);
    _this21 = _callSuper(this, qe, [t, U(r, !1)]);
    _defineProperty(_this21, "name", "InvalidDatasourceError");
    _defineProperty(_this21, "code", "P6001");
    return _this21;
  }
  _inherits(qe, _ie);
  return _createClass(qe);
}(ie);
N(qe, "InvalidDatasourceError");
function Rs(e) {
  var t = {
      clientVersion: e.clientVersion
    },
    r = Object.keys(e.inlineDatasources)[0],
    n = ft({
      inlineDatasources: e.inlineDatasources,
      overrideDatasources: e.overrideDatasources,
      clientVersion: e.clientVersion,
      env: _objectSpread(_objectSpread({}, e.env), _typeof(y) < "u" ? y.env : {})
    }),
    i;
  try {
    i = new URL(n);
  } catch (_unused2) {
    throw new qe("Error validating datasource `".concat(r, "`: the URL must start with the protocol `prisma://`"), t);
  }
  var _i11 = i,
    o = _i11.protocol,
    s = _i11.searchParams;
  if (o !== "prisma:" && o !== fr) throw new qe("Error validating datasource `".concat(r, "`: the URL must start with the protocol `prisma://` or `prisma+postgres://`"), t);
  var a = s.get("api_key");
  if (a === null || a.length < 1) throw new qe("Error validating datasource `".concat(r, "`: the URL must contain a valid API key"), t);
  var l = hn(i) ? "http:" : "https:";
  y.env.TEST_CLIENT_ENGINE_REMOTE_EXECUTOR && i.searchParams.has("use_http") && (l = "http:");
  var d = new URL(i.href.replace(o, l));
  return {
    apiKey: a,
    url: d
  };
}
f();
u();
c();
p();
m();
var Cs = Qe(zi()),
  Hr = (_Class21_brand = /*#__PURE__*/new WeakSet(), /*#__PURE__*/function () {
    function Hr(_ref25) {
      var _t6 = _ref25.apiKey,
        r = _ref25.tracingHelper,
        n = _ref25.logLevel,
        i = _ref25.logQueries,
        o = _ref25.engineHash;
      _classCallCheck(this, Hr);
      _classPrivateMethodInitSpec(this, _Class21_brand);
      _defineProperty(this, "apiKey", void 0);
      _defineProperty(this, "tracingHelper", void 0);
      _defineProperty(this, "logLevel", void 0);
      _defineProperty(this, "logQueries", void 0);
      _defineProperty(this, "engineHash", void 0);
      this.apiKey = _t6, this.tracingHelper = r, this.logLevel = n, this.logQueries = i, this.engineHash = o;
    }
    return _createClass(Hr, [{
      key: "build",
      value: function build() {
        var _ref26 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
          t = _ref26.traceparent,
          r = _ref26.transactionId;
        var n = {
          Accept: "application/json",
          Authorization: "Bearer ".concat(this.apiKey),
          "Content-Type": "application/json",
          "Prisma-Engine-Hash": this.engineHash,
          "Prisma-Engine-Version": Cs.enginesVersion
        };
        this.tracingHelper.isEnabled() && (n.traceparent = t !== null && t !== void 0 ? t : this.tracingHelper.getTraceParent()), r && (n["X-Transaction-Id"] = r);
        var i = _assertClassBrand(_Class21_brand, this, _e10).call(this);
        return i.length > 0 && (n["X-Capture-Telemetry"] = i.join(", ")), n;
      }
    }]);
  }());
function _e10() {
  var t = [];
  return this.tracingHelper.isEnabled() && t.push("tracing"), this.logLevel && t.push(this.logLevel), this.logQueries && t.push("query"), t;
}
f();
u();
c();
p();
m();
function ep(e) {
  return e[0] * 1e3 + e[1] / 1e6;
}
function Qn(e) {
  return new Date(ep(e));
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var dt = /*#__PURE__*/function (_ie2) {
  function dt(t) {
    var _this22;
    _classCallCheck(this, dt);
    _this22 = _callSuper(this, dt, ["This request must be retried", U(t, !0)]);
    _defineProperty(_this22, "name", "ForcedRetryError");
    _defineProperty(_this22, "code", "P5001");
    return _this22;
  }
  _inherits(dt, _ie2);
  return _createClass(dt);
}(ie);
N(dt, "ForcedRetryError");
f();
u();
c();
p();
m();
var Ve = /*#__PURE__*/function (_ie3) {
  function Ve(t, r) {
    var _this23;
    _classCallCheck(this, Ve);
    _this23 = _callSuper(this, Ve, [t, U(r, !1)]);
    _defineProperty(_this23, "name", "NotImplementedYetError");
    _defineProperty(_this23, "code", "P5004");
    return _this23;
  }
  _inherits(Ve, _ie3);
  return _createClass(Ve);
}(ie);
N(Ve, "NotImplementedYetError");
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var G = /*#__PURE__*/function (_ie4) {
  function G(t, r) {
    var _this24;
    _classCallCheck(this, G);
    _this24 = _callSuper(this, G, [t, r]), _defineProperty(_assertThisInitialized(_this24), "response", void 0), _this24.response = r.response;
    var n = _this24.response.headers.get("prisma-request-id");
    if (n) {
      var i = "(The request id was: ".concat(n, ")");
      _this24.message = _this24.message + " " + i;
    }
    return _this24;
  }
  _inherits(G, _ie4);
  return _createClass(G);
}(ie);
var $e = /*#__PURE__*/function (_G) {
  function $e(t) {
    var _this25;
    _classCallCheck(this, $e);
    _this25 = _callSuper(this, $e, ["Schema needs to be uploaded", U(t, !0)]);
    _defineProperty(_this25, "name", "SchemaMissingError");
    _defineProperty(_this25, "code", "P5005");
    return _this25;
  }
  _inherits($e, _G);
  return _createClass($e);
}(G);
N($e, "SchemaMissingError");
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Kn = "This request could not be understood by the server",
  jt = /*#__PURE__*/function (_G2) {
    function jt(t, r, n) {
      var _this26;
      _classCallCheck(this, jt);
      _this26 = _callSuper(this, jt, [r || Kn, U(t, !1)]), _defineProperty(_assertThisInitialized(_this26), "name", "BadRequestError"), _defineProperty(_assertThisInitialized(_this26), "code", "P5000"), n && (_this26.code = n);
      return _this26;
    }
    _inherits(jt, _G2);
    return _createClass(jt);
  }(G);
N(jt, "BadRequestError");
f();
u();
c();
p();
m();
var Gt = /*#__PURE__*/function (_G3) {
  function Gt(t, r) {
    var _this27;
    _classCallCheck(this, Gt);
    _this27 = _callSuper(this, Gt, ["Engine not started: healthcheck timeout", U(t, !0)]), _defineProperty(_assertThisInitialized(_this27), "name", "HealthcheckTimeoutError"), _defineProperty(_assertThisInitialized(_this27), "code", "P5013"), _defineProperty(_assertThisInitialized(_this27), "logs", void 0), _this27.logs = r;
    return _this27;
  }
  _inherits(Gt, _G3);
  return _createClass(Gt);
}(G);
N(Gt, "HealthcheckTimeoutError");
f();
u();
c();
p();
m();
var Jt = /*#__PURE__*/function (_G4) {
  function Jt(t, r, n) {
    var _this28;
    _classCallCheck(this, Jt);
    _this28 = _callSuper(this, Jt, [r, U(t, !0)]), _defineProperty(_assertThisInitialized(_this28), "name", "EngineStartupError"), _defineProperty(_assertThisInitialized(_this28), "code", "P5014"), _defineProperty(_assertThisInitialized(_this28), "logs", void 0), _this28.logs = n;
    return _this28;
  }
  _inherits(Jt, _G4);
  return _createClass(Jt);
}(G);
N(Jt, "EngineStartupError");
f();
u();
c();
p();
m();
var Qt = /*#__PURE__*/function (_G5) {
  function Qt(t) {
    var _this29;
    _classCallCheck(this, Qt);
    _this29 = _callSuper(this, Qt, ["Engine version is not supported", U(t, !1)]);
    _defineProperty(_this29, "name", "EngineVersionNotSupportedError");
    _defineProperty(_this29, "code", "P5012");
    return _this29;
  }
  _inherits(Qt, _G5);
  return _createClass(Qt);
}(G);
N(Qt, "EngineVersionNotSupportedError");
f();
u();
c();
p();
m();
var Wn = "Request timed out",
  Kt = /*#__PURE__*/function (_G6) {
    function Kt(t) {
      var _this30;
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : Wn;
      _classCallCheck(this, Kt);
      _this30 = _callSuper(this, Kt, [r, U(t, !1)]);
      _defineProperty(_this30, "name", "GatewayTimeoutError");
      _defineProperty(_this30, "code", "P5009");
      return _this30;
    }
    _inherits(Kt, _G6);
    return _createClass(Kt);
  }(G);
N(Kt, "GatewayTimeoutError");
f();
u();
c();
p();
m();
var tp = "Interactive transaction error",
  Wt = /*#__PURE__*/function (_G7) {
    function Wt(t) {
      var _this31;
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : tp;
      _classCallCheck(this, Wt);
      _this31 = _callSuper(this, Wt, [r, U(t, !1)]);
      _defineProperty(_this31, "name", "InteractiveTransactionError");
      _defineProperty(_this31, "code", "P5015");
      return _this31;
    }
    _inherits(Wt, _G7);
    return _createClass(Wt);
  }(G);
N(Wt, "InteractiveTransactionError");
f();
u();
c();
p();
m();
var rp = "Request parameters are invalid",
  Ht = /*#__PURE__*/function (_G8) {
    function Ht(t) {
      var _this32;
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : rp;
      _classCallCheck(this, Ht);
      _this32 = _callSuper(this, Ht, [r, U(t, !1)]);
      _defineProperty(_this32, "name", "InvalidRequestError");
      _defineProperty(_this32, "code", "P5011");
      return _this32;
    }
    _inherits(Ht, _G8);
    return _createClass(Ht);
  }(G);
N(Ht, "InvalidRequestError");
f();
u();
c();
p();
m();
var Hn = "Requested resource does not exist",
  zt = /*#__PURE__*/function (_G9) {
    function zt(t) {
      var _this33;
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : Hn;
      _classCallCheck(this, zt);
      _this33 = _callSuper(this, zt, [r, U(t, !1)]);
      _defineProperty(_this33, "name", "NotFoundError");
      _defineProperty(_this33, "code", "P5003");
      return _this33;
    }
    _inherits(zt, _G9);
    return _createClass(zt);
  }(G);
N(zt, "NotFoundError");
f();
u();
c();
p();
m();
var zn = "Unknown server error",
  gt = /*#__PURE__*/function (_G0) {
    function gt(t, r, n) {
      var _this34;
      _classCallCheck(this, gt);
      _this34 = _callSuper(this, gt, [r || zn, U(t, !0)]), _defineProperty(_assertThisInitialized(_this34), "name", "ServerError"), _defineProperty(_assertThisInitialized(_this34), "code", "P5006"), _defineProperty(_assertThisInitialized(_this34), "logs", void 0), _this34.logs = n;
      return _this34;
    }
    _inherits(gt, _G0);
    return _createClass(gt);
  }(G);
N(gt, "ServerError");
f();
u();
c();
p();
m();
var Yn = "Unauthorized, check your connection string",
  Yt = /*#__PURE__*/function (_G1) {
    function Yt(t) {
      var _this35;
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : Yn;
      _classCallCheck(this, Yt);
      _this35 = _callSuper(this, Yt, [r, U(t, !1)]);
      _defineProperty(_this35, "name", "UnauthorizedError");
      _defineProperty(_this35, "code", "P5007");
      return _this35;
    }
    _inherits(Yt, _G1);
    return _createClass(Yt);
  }(G);
N(Yt, "UnauthorizedError");
f();
u();
c();
p();
m();
var Zn = "Usage exceeded, retry again later",
  Zt = /*#__PURE__*/function (_G10) {
    function Zt(t) {
      var _this36;
      var r = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : Zn;
      _classCallCheck(this, Zt);
      _this36 = _callSuper(this, Zt, [r, U(t, !0)]);
      _defineProperty(_this36, "name", "UsageExceededError");
      _defineProperty(_this36, "code", "P5008");
      return _this36;
    }
    _inherits(Zt, _G10);
    return _createClass(Zt);
  }(G);
N(Zt, "UsageExceededError");
function np(_x) {
  return _np.apply(this, arguments);
}
function _np() {
  _np = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19(e) {
    var t, r, n, _t19, _t20, _t21;
    return _regenerator().w(function (_context20) {
      while (1) switch (_context20.p = _context20.n) {
        case 0:
          _context20.p = 0;
          _context20.n = 1;
          return e.text();
        case 1:
          t = _context20.v;
          _context20.n = 3;
          break;
        case 2:
          _context20.p = 2;
          _t19 = _context20.v;
          return _context20.a(2, {
            type: "EmptyError"
          });
        case 3:
          _context20.p = 3;
          r = JSON.parse(t);
          if (!(typeof r == "string")) {
            _context20.n = 6;
            break;
          }
          _t20 = r;
          _context20.n = _t20 === "InternalDataProxyError" ? 4 : 5;
          break;
        case 4:
          return _context20.a(2, {
            type: "DataProxyError",
            body: r
          });
        case 5:
          return _context20.a(2, {
            type: "UnknownTextError",
            body: r
          });
        case 6:
          if (!(_typeof(r) == "object" && r !== null)) {
            _context20.n = 8;
            break;
          }
          if (!("is_panic" in r && "message" in r && "error_code" in r)) {
            _context20.n = 7;
            break;
          }
          return _context20.a(2, {
            type: "QueryEngineError",
            body: r
          });
        case 7:
          if (!("EngineNotStarted" in r || "InteractiveTransactionMisrouted" in r || "InvalidRequestError" in r)) {
            _context20.n = 8;
            break;
          }
          n = Object.values(r)[0].reason;
          return _context20.a(2, typeof n == "string" && !["SchemaMissing", "EngineVersionNotSupported"].includes(n) ? {
            type: "UnknownJsonError",
            body: r
          } : {
            type: "DataProxyError",
            body: r
          });
        case 8:
          return _context20.a(2, {
            type: "UnknownJsonError",
            body: r
          });
        case 9:
          _context20.p = 9;
          _t21 = _context20.v;
          return _context20.a(2, t === "" ? {
            type: "EmptyError"
          } : {
            type: "UnknownTextError",
            body: t
          });
      }
    }, _callee19, null, [[3, 9], [0, 2]]);
  }));
  return _np.apply(this, arguments);
}
function Xt(_x2, _x3) {
  return _Xt.apply(this, arguments);
}
function _Xt() {
  _Xt = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(e, t) {
    var r, n, _n$body$EngineNotStar, i, o, _n$body$EngineNotStar2, _i23, _o3, _i24, _i25;
    return _regenerator().w(function (_context21) {
      while (1) switch (_context21.n) {
        case 0:
          if (!e.ok) {
            _context21.n = 1;
            break;
          }
          return _context21.a(2);
        case 1:
          r = {
            clientVersion: t,
            response: e
          };
          _context21.n = 2;
          return np(e);
        case 2:
          n = _context21.v;
          if (!(n.type === "QueryEngineError")) {
            _context21.n = 3;
            break;
          }
          throw new se(n.body.message, {
            code: n.body.error_code,
            clientVersion: t
          });
        case 3:
          if (!(n.type === "DataProxyError")) {
            _context21.n = 11;
            break;
          }
          if (!(n.body === "InternalDataProxyError")) {
            _context21.n = 4;
            break;
          }
          throw new gt(r, "Internal Data Proxy error");
        case 4:
          if (!("EngineNotStarted" in n.body)) {
            _context21.n = 9;
            break;
          }
          if (!(n.body.EngineNotStarted.reason === "SchemaMissing")) {
            _context21.n = 5;
            break;
          }
          return _context21.a(2, new $e(r));
        case 5:
          if (!(n.body.EngineNotStarted.reason === "EngineVersionNotSupported")) {
            _context21.n = 6;
            break;
          }
          throw new Qt(r);
        case 6:
          if (!("EngineStartupError" in n.body.EngineNotStarted.reason)) {
            _context21.n = 7;
            break;
          }
          _n$body$EngineNotStar = n.body.EngineNotStarted.reason.EngineStartupError, i = _n$body$EngineNotStar.msg, o = _n$body$EngineNotStar.logs;
          throw new Jt(r, i, o);
        case 7:
          if (!("KnownEngineStartupError" in n.body.EngineNotStarted.reason)) {
            _context21.n = 8;
            break;
          }
          _n$body$EngineNotStar2 = n.body.EngineNotStarted.reason.KnownEngineStartupError, _i23 = _n$body$EngineNotStar2.msg, _o3 = _n$body$EngineNotStar2.error_code;
          throw new Q(_i23, t, _o3);
        case 8:
          if (!("HealthcheckTimeout" in n.body.EngineNotStarted.reason)) {
            _context21.n = 9;
            break;
          }
          _i24 = n.body.EngineNotStarted.reason.HealthcheckTimeout.logs;
          throw new Gt(r, _i24);
        case 9:
          if (!("InteractiveTransactionMisrouted" in n.body)) {
            _context21.n = 10;
            break;
          }
          _i25 = {
            IDParseError: "Could not parse interactive transaction ID",
            NoQueryEngineFoundError: "Could not find Query Engine for the specified host and transaction ID",
            TransactionStartError: "Could not start interactive transaction"
          };
          throw new Wt(r, _i25[n.body.InteractiveTransactionMisrouted.reason]);
        case 10:
          if (!("InvalidRequestError" in n.body)) {
            _context21.n = 11;
            break;
          }
          throw new Ht(r, n.body.InvalidRequestError.reason);
        case 11:
          if (!(e.status === 401 || e.status === 403)) {
            _context21.n = 12;
            break;
          }
          throw new Yt(r, ht(Yn, n));
        case 12:
          if (!(e.status === 404)) {
            _context21.n = 13;
            break;
          }
          return _context21.a(2, new zt(r, ht(Hn, n)));
        case 13:
          if (!(e.status === 429)) {
            _context21.n = 14;
            break;
          }
          throw new Zt(r, ht(Zn, n));
        case 14:
          if (!(e.status === 504)) {
            _context21.n = 15;
            break;
          }
          throw new Kt(r, ht(Wn, n));
        case 15:
          if (!(e.status >= 500)) {
            _context21.n = 16;
            break;
          }
          throw new gt(r, ht(zn, n));
        case 16:
          if (!(e.status >= 400)) {
            _context21.n = 17;
            break;
          }
          throw new jt(r, ht(Kn, n));
        case 17:
          return _context21.a(2);
      }
    }, _callee20);
  }));
  return _Xt.apply(this, arguments);
}
function ht(e, t) {
  return t.type === "EmptyError" ? e : "".concat(e, ": ").concat(JSON.stringify(t));
}
f();
u();
c();
p();
m();
function Ss(e) {
  var t = Math.pow(2, e) * 50,
    r = Math.ceil(Math.random() * t) - Math.ceil(t / 2),
    n = t + r;
  return new Promise(function (i) {
    return setTimeout(function () {
      return i(n);
    }, n);
  });
}
f();
u();
c();
p();
m();
var Ae = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function Is(e) {
  var t = new TextEncoder().encode(e),
    r = "",
    n = t.byteLength,
    i = n % 3,
    o = n - i,
    s,
    a,
    l,
    d,
    g;
  for (var h = 0; h < o; h = h + 3) g = t[h] << 16 | t[h + 1] << 8 | t[h + 2], s = (g & 16515072) >> 18, a = (g & 258048) >> 12, l = (g & 4032) >> 6, d = g & 63, r += Ae[s] + Ae[a] + Ae[l] + Ae[d];
  return i == 1 ? (g = t[o], s = (g & 252) >> 2, a = (g & 3) << 4, r += Ae[s] + Ae[a] + "==") : i == 2 && (g = t[o] << 8 | t[o + 1], s = (g & 64512) >> 10, a = (g & 1008) >> 4, l = (g & 15) << 2, r += Ae[s] + Ae[a] + Ae[l] + "="), r;
}
f();
u();
c();
p();
m();
function Os(e) {
  var _e$generator;
  if (!!((_e$generator = e.generator) !== null && _e$generator !== void 0 && _e$generator.previewFeatures.some(function (r) {
    return r.toLowerCase().includes("metrics");
  }))) throw new Q("The `metrics` preview feature is not yet available with Accelerate.\nPlease remove `metrics` from the `previewFeatures` in your schema.\n\nMore information about Accelerate: https://pris.ly/d/accelerate", e.clientVersion);
}
f();
u();
c();
p();
m();
var ks = {
  "@prisma/debug": "workspace:*",
  "@prisma/engines-version": "6.18.0-8.34b5a692b7bd79939a9a2c3ef97d816e749cda2f",
  "@prisma/fetch-engine": "workspace:*",
  "@prisma/get-platform": "workspace:*"
};
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var er = /*#__PURE__*/function (_ie5) {
  function er(t, r) {
    var _this37;
    _classCallCheck(this, er);
    _this37 = _callSuper(this, er, ["Cannot fetch data from service:\n".concat(t), U(r, !0)]);
    _defineProperty(_this37, "name", "RequestError");
    _defineProperty(_this37, "code", "P5010");
    return _this37;
  }
  _inherits(er, _ie5);
  return _createClass(er);
}(ie);
N(er, "RequestError");
function je(_x4, _x5) {
  return _je.apply(this, arguments);
}
function _je() {
  _je = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(e, t) {
    var r,
      n,
      i,
      o,
      _s$message,
      a,
      _args22 = arguments,
      _t22;
    return _regenerator().w(function (_context22) {
      while (1) switch (_context22.p = _context22.n) {
        case 0:
          r = _args22.length > 2 && _args22[2] !== undefined ? _args22[2] : function (n) {
            return n;
          };
          n = t.clientVersion, i = _objectWithoutProperties(t, _excluded5), o = r(fetch);
          _context22.p = 1;
          _context22.n = 2;
          return o(e, i);
        case 2:
          return _context22.a(2, _context22.v);
        case 3:
          _context22.p = 3;
          _t22 = _context22.v;
          a = (_s$message = _t22.message) !== null && _s$message !== void 0 ? _s$message : "Unknown error";
          throw new er(a, {
            clientVersion: n,
            cause: _t22
          });
        case 4:
          return _context22.a(2);
      }
    }, _callee21, null, [[1, 3]]);
  }));
  return _je.apply(this, arguments);
}
var op = /^[1-9][0-9]*\.[0-9]+\.[0-9]+$/,
  Ds = Z("prisma:client:dataproxyEngine");
function sp(_x6, _x7) {
  return _sp.apply(this, arguments);
}
function _sp() {
  _sp = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22(e, t) {
    var _t$clientVersion, _n$split;
    var r, n, _ref49, _ref50, i, o, _r$split, _ref51, _ref52, s, _s$split, _s$split2, a, l, d, g, h, T, I, _t23, _t24, _t25, _t26, _t27;
    return _regenerator().w(function (_context23) {
      while (1) switch (_context23.p = _context23.n) {
        case 0:
          r = ks["@prisma/engines-version"], n = (_t$clientVersion = t.clientVersion) !== null && _t$clientVersion !== void 0 ? _t$clientVersion : "unknown";
          if (!(y.env.PRISMA_CLIENT_DATA_PROXY_CLIENT_VERSION || globalThis.PRISMA_CLIENT_DATA_PROXY_CLIENT_VERSION)) {
            _context23.n = 1;
            break;
          }
          return _context23.a(2, y.env.PRISMA_CLIENT_DATA_PROXY_CLIENT_VERSION || globalThis.PRISMA_CLIENT_DATA_PROXY_CLIENT_VERSION);
        case 1:
          if (!(e.includes("accelerate") && n !== "0.0.0" && n !== "in-memory")) {
            _context23.n = 2;
            break;
          }
          return _context23.a(2, n);
        case 2:
          _ref49 = (_n$split = n === null || n === void 0 ? void 0 : n.split("-")) !== null && _n$split !== void 0 ? _n$split : [], _ref50 = _slicedToArray(_ref49, 2), i = _ref50[0], o = _ref50[1];
          if (!(o === void 0 && op.test(i))) {
            _context23.n = 3;
            break;
          }
          return _context23.a(2, i);
        case 3:
          if (!(o !== void 0 || n === "0.0.0" || n === "in-memory")) {
            _context23.n = 12;
            break;
          }
          _ref51 = (_r$split = r.split("-")) !== null && _r$split !== void 0 ? _r$split : [];
          _ref52 = _slicedToArray(_ref51, 1);
          s = _ref52[0];
          _s$split = s.split(".");
          _s$split2 = _slicedToArray(_s$split, 3);
          a = _s$split2[0];
          l = _s$split2[1];
          d = _s$split2[2];
          g = ap("<=".concat(a, ".").concat(l, ".").concat(d));
          _context23.n = 4;
          return je(g, {
            clientVersion: n
          });
        case 4:
          h = _context23.v;
          if (h.ok) {
            _context23.n = 7;
            break;
          }
          _t23 = Error;
          _t24 = "Failed to fetch stable Prisma version, unpkg.com status ".concat(h.status, " ").concat(h.statusText, ", response body: ");
          _context23.n = 5;
          return h.text();
        case 5:
          _t25 = _context23.v;
          if (_t25) {
            _context23.n = 6;
            break;
          }
          _t25 = "<empty body>";
        case 6:
          _t26 = _t24.concat.call(_t24, _t25);
          throw new _t23(_t26);
        case 7:
          _context23.n = 8;
          return h.text();
        case 8:
          T = _context23.v;
          Ds("length of body fetched from unpkg.com", T.length);
          _context23.p = 9;
          I = JSON.parse(T);
          _context23.n = 11;
          break;
        case 10:
          _context23.p = 10;
          _t27 = _context23.v;
          throw console.error("JSON.parse error: body fetched from unpkg.com: ", T), _t27;
        case 11:
          return _context23.a(2, I.version);
        case 12:
          throw new Ve("Only `major.minor.patch` versions are supported by Accelerate.", {
            clientVersion: n
          });
        case 13:
          return _context23.a(2);
      }
    }, _callee22, null, [[9, 10]]);
  }));
  return _sp.apply(this, arguments);
}
function Ms(_x8, _x9) {
  return _Ms.apply(this, arguments);
}
function _Ms() {
  _Ms = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23(e, t) {
    var r;
    return _regenerator().w(function (_context24) {
      while (1) switch (_context24.n) {
        case 0:
          _context24.n = 1;
          return sp(e, t);
        case 1:
          r = _context24.v;
          return _context24.a(2, (Ds("version", r), r));
      }
    }, _callee23);
  }));
  return _Ms.apply(this, arguments);
}
function ap(e) {
  return encodeURI("https://unpkg.com/prisma@".concat(e, "/package.json"));
}
var _s = 3,
  tr = Z("prisma:client:dataproxyEngine"),
  yt = /*#__PURE__*/function () {
    function yt(t) {
      _classCallCheck(this, yt);
      _defineProperty(this, "name", "DataProxyEngine");
      _defineProperty(this, "inlineSchema", void 0);
      _defineProperty(this, "inlineSchemaHash", void 0);
      _defineProperty(this, "inlineDatasources", void 0);
      _defineProperty(this, "config", void 0);
      _defineProperty(this, "logEmitter", void 0);
      _defineProperty(this, "env", void 0);
      _defineProperty(this, "clientVersion", void 0);
      _defineProperty(this, "engineHash", void 0);
      _defineProperty(this, "tracingHelper", void 0);
      _defineProperty(this, "remoteClientVersion", void 0);
      _defineProperty(this, "host", void 0);
      _defineProperty(this, "headerBuilder", void 0);
      _defineProperty(this, "startPromise", void 0);
      _defineProperty(this, "protocol", void 0);
      Os(t), this.config = t, this.env = t.env, this.inlineSchema = Is(t.inlineSchema), this.inlineDatasources = t.inlineDatasources, this.inlineSchemaHash = t.inlineSchemaHash, this.clientVersion = t.clientVersion, this.engineHash = t.engineVersion, this.logEmitter = t.logEmitter, this.tracingHelper = t.tracingHelper;
    }
    return _createClass(yt, [{
      key: "apiKey",
      value: function apiKey() {
        return this.headerBuilder.apiKey;
      }
    }, {
      key: "version",
      value: function version() {
        return this.engineHash;
      }
    }, {
      key: "start",
      value: function () {
        var _start = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
          var _this38 = this;
          var _t7;
          return _regenerator().w(function (_context2) {
            while (1) switch (_context2.n) {
              case 0:
                _t7 = this.startPromise !== void 0;
                if (!_t7) {
                  _context2.n = 1;
                  break;
                }
                _context2.n = 1;
                return this.startPromise;
              case 1:
                this.startPromise = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
                  var _this38$config$logLev;
                  var _this38$getURLAndAPIK, t, r;
                  return _regenerator().w(function (_context) {
                    while (1) switch (_context.n) {
                      case 0:
                        _this38$getURLAndAPIK = _this38.getURLAndAPIKey(), t = _this38$getURLAndAPIK.apiKey, r = _this38$getURLAndAPIK.url;
                        _this38.host = r.host;
                        _this38.protocol = r.protocol;
                        _this38.headerBuilder = new Hr({
                          apiKey: t,
                          tracingHelper: _this38.tracingHelper,
                          logLevel: (_this38$config$logLev = _this38.config.logLevel) !== null && _this38$config$logLev !== void 0 ? _this38$config$logLev : "error",
                          logQueries: _this38.config.logQueries,
                          engineHash: _this38.engineHash
                        });
                        _context.n = 1;
                        return Ms(_this38.host, _this38.config);
                      case 1:
                        _this38.remoteClientVersion = _context.v;
                        tr("host", _this38.host);
                        tr("protocol", _this38.protocol);
                      case 2:
                        return _context.a(2);
                    }
                  }, _callee);
                }))();
                _context2.n = 2;
                return this.startPromise;
              case 2:
                return _context2.a(2);
            }
          }, _callee2, this);
        }));
        function start() {
          return _start.apply(this, arguments);
        }
        return start;
      }()
    }, {
      key: "stop",
      value: function () {
        var _stop = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
          return _regenerator().w(function (_context3) {
            while (1) switch (_context3.n) {
              case 0:
                return _context3.a(2);
            }
          }, _callee3);
        }));
        function stop() {
          return _stop.apply(this, arguments);
        }
        return stop;
      }()
    }, {
      key: "propagateResponseExtensions",
      value: function propagateResponseExtensions(t) {
        var _t$logs,
          _this39 = this,
          _t$traces;
        t !== null && t !== void 0 && (_t$logs = t.logs) !== null && _t$logs !== void 0 && _t$logs.length && t.logs.forEach(function (r) {
          switch (r.level) {
            case "debug":
            case "trace":
              tr(r);
              break;
            case "error":
            case "warn":
            case "info":
              {
                var _r$attributes$message, _r$target;
                _this39.logEmitter.emit(r.level, {
                  timestamp: Qn(r.timestamp),
                  message: (_r$attributes$message = r.attributes.message) !== null && _r$attributes$message !== void 0 ? _r$attributes$message : "",
                  target: (_r$target = r.target) !== null && _r$target !== void 0 ? _r$target : "BinaryEngine"
                });
                break;
              }
            case "query":
              {
                var _r$attributes$query, _r$attributes$duratio, _r$attributes$params, _r$target2;
                _this39.logEmitter.emit("query", {
                  query: (_r$attributes$query = r.attributes.query) !== null && _r$attributes$query !== void 0 ? _r$attributes$query : "",
                  timestamp: Qn(r.timestamp),
                  duration: (_r$attributes$duratio = r.attributes.duration_ms) !== null && _r$attributes$duratio !== void 0 ? _r$attributes$duratio : 0,
                  params: (_r$attributes$params = r.attributes.params) !== null && _r$attributes$params !== void 0 ? _r$attributes$params : "",
                  target: (_r$target2 = r.target) !== null && _r$target2 !== void 0 ? _r$target2 : "BinaryEngine"
                });
                break;
              }
            default:
              r.level;
          }
        }), (t === null || t === void 0 || (_t$traces = t.traces) === null || _t$traces === void 0 ? void 0 : _t$traces.length) && this.tracingHelper.dispatchEngineSpans(t.traces);
      }
    }, {
      key: "onBeforeExit",
      value: function onBeforeExit() {
        throw new Error('"beforeExit" hook is not applicable to the remote query engine');
      }
    }, {
      key: "url",
      value: function () {
        var _url = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(t) {
          return _regenerator().w(function (_context4) {
            while (1) switch (_context4.n) {
              case 0:
                _context4.n = 1;
                return this.start();
              case 1:
                return _context4.a(2, "".concat(this.protocol, "//").concat(this.host, "/").concat(this.remoteClientVersion, "/").concat(this.inlineSchemaHash, "/").concat(t));
            }
          }, _callee4, this);
        }));
        function url(_x0) {
          return _url.apply(this, arguments);
        }
        return url;
      }()
    }, {
      key: "uploadSchema",
      value: function () {
        var _uploadSchema = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
          var _this40 = this;
          var t;
          return _regenerator().w(function (_context6) {
            while (1) switch (_context6.n) {
              case 0:
                t = {
                  name: "schemaUpload",
                  internal: !0
                };
                return _context6.a(2, this.tracingHelper.runInChildSpan(t, /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5() {
                  var r, n, _t8;
                  return _regenerator().w(function (_context5) {
                    while (1) switch (_context5.n) {
                      case 0:
                        _t8 = je;
                        _context5.n = 1;
                        return _this40.url("schema");
                      case 1:
                        _context5.n = 2;
                        return _t8(_context5.v, {
                          method: "PUT",
                          headers: _this40.headerBuilder.build(),
                          body: _this40.inlineSchema,
                          clientVersion: _this40.clientVersion
                        });
                      case 2:
                        r = _context5.v;
                        r.ok || tr("schema response status", r.status);
                        _context5.n = 3;
                        return Xt(r, _this40.clientVersion);
                      case 3:
                        n = _context5.v;
                        if (!n) {
                          _context5.n = 4;
                          break;
                        }
                        throw _this40.logEmitter.emit("warn", {
                          message: "Error while uploading schema: ".concat(n.message),
                          timestamp: new Date(),
                          target: ""
                        }), n;
                      case 4:
                        _this40.logEmitter.emit("info", {
                          message: "Schema (re)uploaded (hash: ".concat(_this40.inlineSchemaHash, ")"),
                          timestamp: new Date(),
                          target: ""
                        });
                      case 5:
                        return _context5.a(2);
                    }
                  }, _callee5);
                }))));
            }
          }, _callee6, this);
        }));
        function uploadSchema() {
          return _uploadSchema.apply(this, arguments);
        }
        return uploadSchema;
      }()
    }, {
      key: "request",
      value: function request(t, _ref29) {
        var r = _ref29.traceparent,
          n = _ref29.interactiveTransaction,
          i = _ref29.customDataProxyFetch;
        return this.requestInternal({
          body: t,
          traceparent: r,
          interactiveTransaction: n,
          customDataProxyFetch: i
        });
      }
    }, {
      key: "requestBatch",
      value: function () {
        var _requestBatch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(t, _ref30) {
          var _this41 = this;
          var r, n, i, o, s;
          return _regenerator().w(function (_context7) {
            while (1) switch (_context7.n) {
              case 0:
                r = _ref30.traceparent, n = _ref30.transaction, i = _ref30.customDataProxyFetch;
                o = (n === null || n === void 0 ? void 0 : n.kind) === "itx" ? n.options : void 0, s = Gr(t, n);
                _context7.n = 1;
                return this.requestInternal({
                  body: s,
                  customDataProxyFetch: i,
                  interactiveTransaction: o,
                  traceparent: r
                });
              case 1:
                return _context7.a(2, _context7.v.map(function (l) {
                  return l.extensions && _this41.propagateResponseExtensions(l.extensions), "errors" in l ? _this41.convertProtocolErrorsToClientError(l.errors) : l;
                }));
            }
          }, _callee7, this);
        }));
        function requestBatch(_x1, _x10) {
          return _requestBatch.apply(this, arguments);
        }
        return requestBatch;
      }()
    }, {
      key: "requestInternal",
      value: function requestInternal(_ref31) {
        var _this42 = this;
        var t = _ref31.body,
          r = _ref31.traceparent,
          n = _ref31.customDataProxyFetch,
          i = _ref31.interactiveTransaction;
        return this.withRetry({
          actionGerund: "querying",
          callback: function () {
            var _callback = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8(_ref32) {
              var o, s, a, l, _t9, _t0;
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.n) {
                  case 0:
                    o = _ref32.logHttpCall;
                    if (!i) {
                      _context8.n = 1;
                      break;
                    }
                    _t9 = "".concat(i.payload.endpoint, "/graphql");
                    _context8.n = 3;
                    break;
                  case 1:
                    _context8.n = 2;
                    return _this42.url("graphql");
                  case 2:
                    _t9 = _context8.v;
                  case 3:
                    s = _t9;
                    o(s);
                    _context8.n = 4;
                    return je(s, {
                      method: "POST",
                      headers: _this42.headerBuilder.build({
                        traceparent: r,
                        transactionId: i === null || i === void 0 ? void 0 : i.id
                      }),
                      body: JSON.stringify(t),
                      clientVersion: _this42.clientVersion
                    }, n);
                  case 4:
                    a = _context8.v;
                    a.ok || tr("graphql response status", a.status);
                    _t0 = _this42;
                    _context8.n = 5;
                    return Xt(a, _this42.clientVersion);
                  case 5:
                    _context8.n = 6;
                    return _t0.handleError.call(_t0, _context8.v);
                  case 6:
                    _context8.n = 7;
                    return a.json();
                  case 7:
                    l = _context8.v;
                    if (!(l.extensions && _this42.propagateResponseExtensions(l.extensions), "errors" in l)) {
                      _context8.n = 8;
                      break;
                    }
                    throw _this42.convertProtocolErrorsToClientError(l.errors);
                  case 8:
                    return _context8.a(2, "batchResult" in l ? l.batchResult : l);
                }
              }, _callee8);
            }));
            function callback(_x11) {
              return _callback.apply(this, arguments);
            }
            return callback;
          }()
        });
      }
    }, {
      key: "transaction",
      value: function () {
        var _transaction = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0(t, r, n) {
          var _this43 = this;
          var i;
          return _regenerator().w(function (_context0) {
            while (1) switch (_context0.n) {
              case 0:
                i = {
                  start: "starting",
                  commit: "committing",
                  rollback: "rolling back"
                };
                return _context0.a(2, this.withRetry({
                  actionGerund: "".concat(i[t], " transaction"),
                  callback: function () {
                    var _callback2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(_ref33) {
                      var o, s, a, l, d, g, h, T, _s2, _a2, _l4, _d2, _t1, _t10;
                      return _regenerator().w(function (_context9) {
                        while (1) switch (_context9.n) {
                          case 0:
                            o = _ref33.logHttpCall;
                            if (!(t === "start")) {
                              _context9.n = 6;
                              break;
                            }
                            s = JSON.stringify({
                              max_wait: n.maxWait,
                              timeout: n.timeout,
                              isolation_level: n.isolationLevel
                            });
                            _context9.n = 1;
                            return _this43.url("transaction/start");
                          case 1:
                            a = _context9.v;
                            o(a);
                            _context9.n = 2;
                            return je(a, {
                              method: "POST",
                              headers: _this43.headerBuilder.build({
                                traceparent: r.traceparent
                              }),
                              body: s,
                              clientVersion: _this43.clientVersion
                            });
                          case 2:
                            l = _context9.v;
                            _t1 = _this43;
                            _context9.n = 3;
                            return Xt(l, _this43.clientVersion);
                          case 3:
                            _context9.n = 4;
                            return _t1.handleError.call(_t1, _context9.v);
                          case 4:
                            _context9.n = 5;
                            return l.json();
                          case 5:
                            d = _context9.v;
                            g = d.extensions;
                            g && _this43.propagateResponseExtensions(g);
                            h = d.id, T = d["data-proxy"].endpoint;
                            return _context9.a(2, {
                              id: h,
                              payload: {
                                endpoint: T
                              }
                            });
                          case 6:
                            _s2 = "".concat(n.payload.endpoint, "/").concat(t);
                            o(_s2);
                            _context9.n = 7;
                            return je(_s2, {
                              method: "POST",
                              headers: _this43.headerBuilder.build({
                                traceparent: r.traceparent
                              }),
                              clientVersion: _this43.clientVersion
                            });
                          case 7:
                            _a2 = _context9.v;
                            _t10 = _this43;
                            _context9.n = 8;
                            return Xt(_a2, _this43.clientVersion);
                          case 8:
                            _context9.n = 9;
                            return _t10.handleError.call(_t10, _context9.v);
                          case 9:
                            _context9.n = 10;
                            return _a2.json();
                          case 10:
                            _l4 = _context9.v;
                            _d2 = _l4.extensions;
                            _d2 && _this43.propagateResponseExtensions(_d2);
                            return _context9.a(2);
                          case 11:
                            return _context9.a(2);
                        }
                      }, _callee9);
                    }));
                    function callback(_x15) {
                      return _callback2.apply(this, arguments);
                    }
                    return callback;
                  }()
                }));
            }
          }, _callee0, this);
        }));
        function transaction(_x12, _x13, _x14) {
          return _transaction.apply(this, arguments);
        }
        return transaction;
      }()
    }, {
      key: "getURLAndAPIKey",
      value: function getURLAndAPIKey() {
        return Rs({
          clientVersion: this.clientVersion,
          env: this.env,
          inlineDatasources: this.inlineDatasources,
          overrideDatasources: this.config.overrideDatasources
        });
      }
    }, {
      key: "metrics",
      value: function metrics() {
        throw new Ve("Metrics are not yet supported for Accelerate", {
          clientVersion: this.clientVersion
        });
      }
    }, {
      key: "withRetry",
      value: function () {
        var _withRetry = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(t) {
          var _this44 = this;
          var _loop3, _ret2, r;
          return _regenerator().w(function (_context10) {
            while (1) switch (_context10.n) {
              case 0:
                _loop3 = /*#__PURE__*/_regenerator().m(function _loop3(r) {
                  var n, _i$message, o, _t11, _t12;
                  return _regenerator().w(function (_context1) {
                    while (1) switch (_context1.p = _context1.n) {
                      case 0:
                        n = function n(i) {
                          _this44.logEmitter.emit("info", {
                            message: "Calling ".concat(i, " (n=").concat(r, ")"),
                            timestamp: new Date(),
                            target: ""
                          });
                        };
                        _context1.p = 1;
                        _context1.n = 2;
                        return t.callback({
                          logHttpCall: n
                        });
                      case 2:
                        _t11 = _context1.v;
                        return _context1.a(2, {
                          v: _t11
                        });
                      case 3:
                        _context1.p = 3;
                        _t12 = _context1.v;
                        if (!(!(_t12 instanceof ie) || !_t12.isRetryable)) {
                          _context1.n = 4;
                          break;
                        }
                        throw _t12;
                      case 4:
                        if (!(r >= _s)) {
                          _context1.n = 5;
                          break;
                        }
                        throw _t12 instanceof dt ? _t12.cause : _t12;
                      case 5:
                        _this44.logEmitter.emit("warn", {
                          message: "Attempt ".concat(r + 1, "/").concat(_s, " failed for ").concat(t.actionGerund, ": ").concat((_i$message = _t12.message) !== null && _i$message !== void 0 ? _i$message : "(unknown)"),
                          timestamp: new Date(),
                          target: ""
                        });
                        _context1.n = 6;
                        return Ss(r);
                      case 6:
                        o = _context1.v;
                        _this44.logEmitter.emit("warn", {
                          message: "Retrying after ".concat(o, "ms"),
                          timestamp: new Date(),
                          target: ""
                        });
                      case 7:
                        return _context1.a(2);
                    }
                  }, _loop3, null, [[1, 3]]);
                });
                r = 0;
              case 1:
                return _context10.d(_regeneratorValues(_loop3(r)), 2);
              case 2:
                _ret2 = _context10.v;
                if (!_ret2) {
                  _context10.n = 3;
                  break;
                }
                return _context10.a(2, _ret2.v);
              case 3:
                r++;
                _context10.n = 1;
                break;
              case 4:
                return _context10.a(2);
            }
          }, _callee1);
        }));
        function withRetry(_x16) {
          return _withRetry.apply(this, arguments);
        }
        return withRetry;
      }()
    }, {
      key: "handleError",
      value: function () {
        var _handleError = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(t) {
          return _regenerator().w(function (_context11) {
            while (1) switch (_context11.n) {
              case 0:
                if (!(t instanceof $e)) {
                  _context11.n = 2;
                  break;
                }
                _context11.n = 1;
                return this.uploadSchema();
              case 1:
                throw new dt({
                  clientVersion: this.clientVersion,
                  cause: t
                });
              case 2:
                if (!t) {
                  _context11.n = 3;
                  break;
                }
                throw t;
              case 3:
                return _context11.a(2);
            }
          }, _callee10, this);
        }));
        function handleError(_x17) {
          return _handleError.apply(this, arguments);
        }
        return handleError;
      }()
    }, {
      key: "convertProtocolErrorsToClientError",
      value: function convertProtocolErrorsToClientError(t) {
        return t.length === 1 ? Jr(t[0], this.config.clientVersion, this.config.activeProvider) : new ae(JSON.stringify(t), {
          clientVersion: this.config.clientVersion
        });
      }
    }, {
      key: "applyPendingMigrations",
      value: function applyPendingMigrations() {
        throw new Error("Method not implemented.");
      }
    }]);
  }();
f();
u();
c();
p();
m();
function Ns(_ref34) {
  var e = _ref34.url,
    t = _ref34.adapter,
    r = _ref34.copyEngine,
    n = _ref34.targetBuildType;
  var i = [],
    o = [],
    s = function s(C) {
      i.push({
        _tag: "warning",
        value: C
      });
    },
    a = function a(C) {
      var M = C.join("\n");
      o.push({
        _tag: "error",
        value: M
      });
    },
    l = !!(e !== null && e !== void 0 && e.startsWith("prisma://")),
    d = dr(e),
    g = !!t,
    h = l || d;
  !g && r && h && n !== "client" && n !== "wasm-compiler-edge" && s(["recommend--no-engine", "In production, we recommend using `prisma generate --no-engine` (See: `prisma generate --help`)"]);
  var T = h || !r;
  g && (T || n === "edge") && (n === "edge" ? a(["Prisma Client was configured to use the `adapter` option but it was imported via its `/edge` endpoint.", "Please either remove the `/edge` endpoint or remove the `adapter` from the Prisma Client constructor."]) : h ? a(["You've provided both a driver adapter and an Accelerate database URL. Driver adapters currently cannot connect to Accelerate.", "Please provide either a driver adapter with a direct database URL or an Accelerate URL and no driver adapter."]) : r || a(["Prisma Client was configured to use the `adapter` option but `prisma generate` was run with `--no-engine`.", "Please run `prisma generate` without `--no-engine` to be able to use Prisma Client with the adapter."]));
  var I = {
    accelerate: T,
    ppg: d,
    driverAdapters: g
  };
  function S(C) {
    return C.length > 0;
  }
  return S(o) ? {
    ok: !1,
    diagnostics: {
      warnings: i,
      errors: o
    },
    isUsing: I
  } : {
    ok: !0,
    diagnostics: {
      warnings: i
    },
    isUsing: I
  };
}
function Fs(_ref35, t) {
  var _ref35$copyEngine = _ref35.copyEngine,
    e = _ref35$copyEngine === void 0 ? !0 : _ref35$copyEngine;
  var r;
  try {
    r = ft({
      inlineDatasources: t.inlineDatasources,
      overrideDatasources: t.overrideDatasources,
      env: _objectSpread(_objectSpread({}, t.env), y.env),
      clientVersion: t.clientVersion
    });
  } catch (_unused3) {}
  var _Ns = Ns({
      url: r,
      adapter: t.adapter,
      copyEngine: e,
      targetBuildType: "edge"
    }),
    n = _Ns.ok,
    i = _Ns.isUsing,
    o = _Ns.diagnostics;
  var _iterator24 = _createForOfIteratorHelper(o.warnings),
    _step24;
  try {
    for (_iterator24.s(); !(_step24 = _iterator24.n()).done;) {
      var _h = _step24.value;
      hr.apply(void 0, _toConsumableArray(_h.value));
    }
  } catch (err) {
    _iterator24.e(err);
  } finally {
    _iterator24.f();
  }
  if (!n) {
    var h = o.errors[0];
    throw new ee(h.value, {
      clientVersion: t.clientVersion
    });
  }
  var s = Ze(t.generator),
    a = s === "library",
    l = s === "binary",
    d = s === "client",
    g = (i.accelerate || i.ppg) && !i.driverAdapters;
  return i.accelerate ? new yt(t) : (i.driverAdapters, i.accelerate, new yt(t));
}
f();
u();
c();
p();
m();
function Ls(_ref36) {
  var _e$previewFeatures;
  var e = _ref36.generator;
  return (_e$previewFeatures = e === null || e === void 0 ? void 0 : e.previewFeatures) !== null && _e$previewFeatures !== void 0 ? _e$previewFeatures : [];
}
f();
u();
c();
p();
m();
var Us = function Us(e) {
  return {
    command: e
  };
};
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
var Bs = function Bs(e) {
  return e.strings.reduce(function (t, r, n) {
    return "".concat(t, "@P").concat(n).concat(r);
  });
};
f();
u();
c();
p();
m();
function wt(e) {
  try {
    return qs(e, "fast");
  } catch (_unused4) {
    return qs(e, "slow");
  }
}
function qs(e, t) {
  return JSON.stringify(e.map(function (r) {
    return $s(r, t);
  }));
}
function $s(e, t) {
  if (Array.isArray(e)) return e.map(function (r) {
    return $s(r, t);
  });
  if (typeof e == "bigint") return {
    prisma__type: "bigint",
    prisma__value: e.toString()
  };
  if (Xe(e)) return {
    prisma__type: "date",
    prisma__value: e.toJSON()
  };
  if (Me.isDecimal(e)) return {
    prisma__type: "decimal",
    prisma__value: e.toJSON()
  };
  if (w.Buffer.isBuffer(e)) return {
    prisma__type: "bytes",
    prisma__value: e.toString("base64")
  };
  if (lp(e)) return {
    prisma__type: "bytes",
    prisma__value: w.Buffer.from(e).toString("base64")
  };
  if (ArrayBuffer.isView(e)) {
    var r = e.buffer,
      n = e.byteOffset,
      i = e.byteLength;
    return {
      prisma__type: "bytes",
      prisma__value: w.Buffer.from(r, n, i).toString("base64")
    };
  }
  return _typeof(e) == "object" && t === "slow" ? js(e) : e;
}
function lp(e) {
  return e instanceof ArrayBuffer || e instanceof SharedArrayBuffer ? !0 : _typeof(e) == "object" && e !== null ? e[Symbol.toStringTag] === "ArrayBuffer" || e[Symbol.toStringTag] === "SharedArrayBuffer" : !1;
}
function js(e) {
  if (_typeof(e) != "object" || e === null) return e;
  if (typeof e.toJSON == "function") return e.toJSON();
  if (Array.isArray(e)) return e.map(Vs);
  var t = {};
  for (var _i12 = 0, _Object$keys3 = Object.keys(e); _i12 < _Object$keys3.length; _i12++) {
    var r = _Object$keys3[_i12];
    t[r] = Vs(e[r]);
  }
  return t;
}
function Vs(e) {
  return typeof e == "bigint" ? e.toString() : js(e);
}
var up = /^(\s*alter\s)/i,
  Gs = Z("prisma:client");
function Xn(e, t, r, n) {
  if (!(e !== "postgresql" && e !== "cockroachdb") && r.length > 0 && up.exec(t)) throw new Error("Running ALTER using ".concat(n, " is not supported\nUsing the example below you can still execute your query with Prisma, but please note that it is vulnerable to SQL injection attacks and requires you to take care of input sanitization.\n\nExample:\n  await prisma.$executeRawUnsafe(`ALTER USER prisma WITH PASSWORD '${password}'`)\n\nMore Information: https://pris.ly/d/execute-raw\n"));
}
var ei = function ei(_ref37) {
    var e = _ref37.clientMethod,
      t = _ref37.activeProvider;
    return function (r) {
      var _i13;
      var n = "",
        i;
      if (qr(r)) n = r.sql, i = {
        values: wt(r.values),
        __prismaRawParameters__: !0
      };else if (Array.isArray(r)) {
        var _r8 = _toArray(r),
          o = _r8[0],
          s = _arrayLikeToArray(_r8).slice(1);
        n = o, i = {
          values: wt(s || []),
          __prismaRawParameters__: !0
        };
      } else switch (t) {
        case "sqlite":
        case "mysql":
          {
            n = r.sql, i = {
              values: wt(r.values),
              __prismaRawParameters__: !0
            };
            break;
          }
        case "cockroachdb":
        case "postgresql":
        case "postgres":
          {
            n = r.text, i = {
              values: wt(r.values),
              __prismaRawParameters__: !0
            };
            break;
          }
        case "sqlserver":
          {
            n = Bs(r), i = {
              values: wt(r.values),
              __prismaRawParameters__: !0
            };
            break;
          }
        default:
          throw new Error("The ".concat(t, " provider does not support ").concat(e));
      }
      return (_i13 = i) !== null && _i13 !== void 0 && _i13.values ? Gs("prisma.".concat(e, "(").concat(n, ", ").concat(i.values, ")")) : Gs("prisma.".concat(e, "(").concat(n, ")")), {
        query: n,
        parameters: i
      };
    };
  },
  Js = {
    requestArgsToMiddlewareArgs: function requestArgsToMiddlewareArgs(e) {
      return [e.strings].concat(_toConsumableArray(e.values));
    },
    middlewareArgsToRequestArgs: function middlewareArgsToRequestArgs(e) {
      var _e11 = _toArray(e),
        t = _e11[0],
        r = _arrayLikeToArray(_e11).slice(1);
      return new ue(t, r);
    }
  },
  Qs = {
    requestArgsToMiddlewareArgs: function requestArgsToMiddlewareArgs(e) {
      return [e];
    },
    middlewareArgsToRequestArgs: function middlewareArgsToRequestArgs(e) {
      return e[0];
    }
  };
f();
u();
c();
p();
m();
function ti(e) {
  return function (r, n) {
    var i,
      o = function o() {
        var s = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : e;
        try {
          return s === void 0 || (s === null || s === void 0 ? void 0 : s.kind) === "itx" ? i !== null && i !== void 0 ? i : i = Ks(r(s)) : Ks(r(s));
        } catch (a) {
          return Promise.reject(a);
        }
      };
    return _defineProperty({
      get spec() {
        return n;
      },
      then: function then(s, a) {
        return o().then(s, a);
      },
      "catch": function _catch(s) {
        return o()["catch"](s);
      },
      "finally": function _finally(s) {
        return o()["finally"](s);
      },
      requestTransaction: function requestTransaction(s) {
        var a = o(s);
        return a.requestTransaction ? a.requestTransaction(s) : a;
      }
    }, Symbol.toStringTag, "PrismaPromise");
  };
}
function Ks(e) {
  return typeof e.then == "function" ? e : Promise.resolve(e);
}
f();
u();
c();
p();
m();
var cp = dn.split(".")[0],
  pp = {
    isEnabled: function isEnabled() {
      return !1;
    },
    getTraceParent: function getTraceParent() {
      return "00-10-10-00";
    },
    dispatchEngineSpans: function dispatchEngineSpans() {},
    getActiveContext: function getActiveContext() {},
    runInChildSpan: function runInChildSpan(e, t) {
      return t();
    }
  },
  ri = /*#__PURE__*/function () {
    function ri() {
      _classCallCheck(this, ri);
    }
    return _createClass(ri, [{
      key: "isEnabled",
      value: function isEnabled() {
        return this.getGlobalTracingHelper().isEnabled();
      }
    }, {
      key: "getTraceParent",
      value: function getTraceParent(t) {
        return this.getGlobalTracingHelper().getTraceParent(t);
      }
    }, {
      key: "dispatchEngineSpans",
      value: function dispatchEngineSpans(t) {
        return this.getGlobalTracingHelper().dispatchEngineSpans(t);
      }
    }, {
      key: "getActiveContext",
      value: function getActiveContext() {
        return this.getGlobalTracingHelper().getActiveContext();
      }
    }, {
      key: "runInChildSpan",
      value: function runInChildSpan(t, r) {
        return this.getGlobalTracingHelper().runInChildSpan(t, r);
      }
    }, {
      key: "getGlobalTracingHelper",
      value: function getGlobalTracingHelper() {
        var _ref39, _t$helper;
        var t = globalThis["V".concat(cp, "_PRISMA_INSTRUMENTATION")],
          r = globalThis.PRISMA_INSTRUMENTATION;
        return (_ref39 = (_t$helper = t === null || t === void 0 ? void 0 : t.helper) !== null && _t$helper !== void 0 ? _t$helper : r === null || r === void 0 ? void 0 : r.helper) !== null && _ref39 !== void 0 ? _ref39 : pp;
      }
    }]);
  }();
function Ws() {
  return new ri();
}
f();
u();
c();
p();
m();
function Hs(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : function () {};
  var r,
    n = new Promise(function (i) {
      return r = i;
    });
  return {
    then: function then(i) {
      return --e === 0 && r(t()), i === null || i === void 0 ? void 0 : i(n);
    }
  };
}
f();
u();
c();
p();
m();
function zs(e) {
  return typeof e == "string" ? e : e.reduce(function (t, r) {
    var n = typeof r == "string" ? r : r.level;
    return n === "query" ? t : t && (r === "info" || t === "info") ? "info" : n;
  }, void 0);
}
f();
u();
c();
p();
m();
f();
u();
c();
p();
m();
function zr(e) {
  return typeof e.batchRequestIdx == "number";
}
f();
u();
c();
p();
m();
function Ys(e) {
  if (e.action !== "findUnique" && e.action !== "findUniqueOrThrow") return;
  var t = [];
  return e.modelName && t.push(e.modelName), e.query.arguments && t.push(ni(e.query.arguments)), t.push(ni(e.query.selection)), t.join("");
}
function ni(e) {
  return "(".concat(Object.keys(e).sort().map(function (r) {
    var n = e[r];
    return _typeof(n) == "object" && n !== null ? "(".concat(r, " ").concat(ni(n), ")") : r;
  }).join(" "), ")");
}
f();
u();
c();
p();
m();
var mp = {
  aggregate: !1,
  aggregateRaw: !1,
  createMany: !0,
  createManyAndReturn: !0,
  createOne: !0,
  deleteMany: !0,
  deleteOne: !0,
  executeRaw: !0,
  findFirst: !1,
  findFirstOrThrow: !1,
  findMany: !1,
  findRaw: !1,
  findUnique: !1,
  findUniqueOrThrow: !1,
  groupBy: !1,
  queryRaw: !1,
  runCommandRaw: !0,
  updateMany: !0,
  updateManyAndReturn: !0,
  updateOne: !0,
  upsertOne: !0
};
function ii(e) {
  return mp[e];
}
f();
u();
c();
p();
m();
var Yr = /*#__PURE__*/function () {
  function Yr(t) {
    _classCallCheck(this, Yr);
    _defineProperty(this, "batches", void 0);
    _defineProperty(this, "tickActive", !1);
    this.options = t;
    this.batches = {};
  }
  return _createClass(Yr, [{
    key: "request",
    value: function request(t) {
      var _this45 = this;
      var r = this.options.batchBy(t);
      return r ? (this.batches[r] || (this.batches[r] = [], this.tickActive || (this.tickActive = !0, y.nextTick(function () {
        _this45.dispatchBatches(), _this45.tickActive = !1;
      }))), new Promise(function (n, i) {
        _this45.batches[r].push({
          request: t,
          resolve: n,
          reject: i
        });
      })) : this.options.singleLoader(t);
    }
  }, {
    key: "dispatchBatches",
    value: function dispatchBatches() {
      var _this46 = this;
      var _loop4 = function _loop4() {
        var r = _this46.batches[t];
        delete _this46.batches[t], r.length === 1 ? _this46.options.singleLoader(r[0].request).then(function (n) {
          n instanceof Error ? r[0].reject(n) : r[0].resolve(n);
        })["catch"](function (n) {
          r[0].reject(n);
        }) : (r.sort(function (n, i) {
          return _this46.options.batchOrder(n.request, i.request);
        }), _this46.options.batchLoader(r.map(function (n) {
          return n.request;
        })).then(function (n) {
          if (n instanceof Error) for (var i = 0; i < r.length; i++) r[i].reject(n);else for (var _i14 = 0; _i14 < r.length; _i14++) {
            var o = n[_i14];
            o instanceof Error ? r[_i14].reject(o) : r[_i14].resolve(o);
          }
        })["catch"](function (n) {
          for (var i = 0; i < r.length; i++) r[i].reject(n);
        }));
      };
      for (var t in this.batches) {
        _loop4();
      }
    }
  }, {
    key: Symbol.toStringTag,
    get: function get() {
      return "DataLoader";
    }
  }]);
}();
f();
u();
c();
p();
m();
function Ge(e, t) {
  if (t === null) return t;
  switch (e) {
    case "bigint":
      return BigInt(t);
    case "bytes":
      {
        var _w$Buffer$from2 = w.Buffer.from(t, "base64"),
          r = _w$Buffer$from2.buffer,
          n = _w$Buffer$from2.byteOffset,
          i = _w$Buffer$from2.byteLength;
        return new Uint8Array(r, n, i);
      }
    case "decimal":
      return new Me(t);
    case "datetime":
    case "date":
      return new Date(t);
    case "time":
      return new Date("1970-01-01T".concat(t, "Z"));
    case "bigint-array":
      return t.map(function (r) {
        return Ge("bigint", r);
      });
    case "bytes-array":
      return t.map(function (r) {
        return Ge("bytes", r);
      });
    case "decimal-array":
      return t.map(function (r) {
        return Ge("decimal", r);
      });
    case "datetime-array":
      return t.map(function (r) {
        return Ge("datetime", r);
      });
    case "date-array":
      return t.map(function (r) {
        return Ge("date", r);
      });
    case "time-array":
      return t.map(function (r) {
        return Ge("time", r);
      });
    default:
      return t;
  }
}
function oi(e) {
  var t = [],
    r = fp(e);
  for (var n = 0; n < e.rows.length; n++) {
    var i = e.rows[n],
      o = _objectSpread({}, r);
    for (var s = 0; s < i.length; s++) o[e.columns[s]] = Ge(e.types[s], i[s]);
    t.push(o);
  }
  return t;
}
function fp(e) {
  var t = {};
  for (var r = 0; r < e.columns.length; r++) t[e.columns[r]] = null;
  return t;
}
var dp = Z("prisma:client:request_handler"),
  Zr = /*#__PURE__*/function () {
    function Zr(t, r) {
      var _this47 = this;
      _classCallCheck(this, Zr);
      _defineProperty(this, "client", void 0);
      _defineProperty(this, "dataloader", void 0);
      _defineProperty(this, "logEmitter", void 0);
      this.logEmitter = r, this.client = t, this.dataloader = new Yr({
        batchLoader: ys(/*#__PURE__*/function () {
          var _ref41 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11(_ref40) {
            var n, i, _n$, o, s, a, l, d;
            return _regenerator().w(function (_context12) {
              while (1) switch (_context12.n) {
                case 0:
                  n = _ref40.requests, i = _ref40.customDataProxyFetch;
                  _n$ = n[0], o = _n$.transaction, s = _n$.otelParentCtx, a = n.map(function (h) {
                    return h.protocolQuery;
                  }), l = _this47.client._tracingHelper.getTraceParent(s), d = n.some(function (h) {
                    return ii(h.protocolQuery.action);
                  });
                  _context12.n = 1;
                  return _this47.client._engine.requestBatch(a, {
                    traceparent: l,
                    transaction: gp(o),
                    containsWrite: d,
                    customDataProxyFetch: i
                  });
                case 1:
                  return _context12.a(2, _context12.v.map(function (h, T) {
                    if (h instanceof Error) return h;
                    try {
                      return _this47.mapQueryEngineResult(n[T], h);
                    } catch (I) {
                      return I;
                    }
                  }));
              }
            }, _callee11);
          }));
          return function (_x18) {
            return _ref41.apply(this, arguments);
          };
        }()),
        singleLoader: function () {
          var _singleLoader = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12(n) {
            var _n$transaction;
            var i, o;
            return _regenerator().w(function (_context13) {
              while (1) switch (_context13.n) {
                case 0:
                  i = ((_n$transaction = n.transaction) === null || _n$transaction === void 0 ? void 0 : _n$transaction.kind) === "itx" ? Zs(n.transaction) : void 0;
                  _context13.n = 1;
                  return _this47.client._engine.request(n.protocolQuery, {
                    traceparent: _this47.client._tracingHelper.getTraceParent(),
                    interactiveTransaction: i,
                    isWrite: ii(n.protocolQuery.action),
                    customDataProxyFetch: n.customDataProxyFetch
                  });
                case 1:
                  o = _context13.v;
                  return _context13.a(2, _this47.mapQueryEngineResult(n, o));
              }
            }, _callee12);
          }));
          function singleLoader(_x19) {
            return _singleLoader.apply(this, arguments);
          }
          return singleLoader;
        }(),
        batchBy: function batchBy(n) {
          var _n$transaction2;
          return (_n$transaction2 = n.transaction) !== null && _n$transaction2 !== void 0 && _n$transaction2.id ? "transaction-".concat(n.transaction.id) : Ys(n.protocolQuery);
        },
        batchOrder: function batchOrder(n, i) {
          var _n$transaction3, _i$transaction;
          return ((_n$transaction3 = n.transaction) === null || _n$transaction3 === void 0 ? void 0 : _n$transaction3.kind) === "batch" && ((_i$transaction = i.transaction) === null || _i$transaction === void 0 ? void 0 : _i$transaction.kind) === "batch" ? n.transaction.index - i.transaction.index : 0;
        }
      });
    }
    return _createClass(Zr, [{
      key: "request",
      value: function () {
        var _request = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13(t) {
          var n, i, o, s, a, _t13;
          return _regenerator().w(function (_context14) {
            while (1) switch (_context14.p = _context14.n) {
              case 0:
                _context14.p = 0;
                _context14.n = 1;
                return this.dataloader.request(t);
              case 1:
                return _context14.a(2, _context14.v);
              case 2:
                _context14.p = 2;
                _t13 = _context14.v;
                n = t.clientMethod, i = t.callsite, o = t.transaction, s = t.args, a = t.modelName;
                this.handleAndLogRequestError({
                  error: _t13,
                  clientMethod: n,
                  callsite: i,
                  transaction: o,
                  args: s,
                  modelName: a,
                  globalOmit: t.globalOmit
                });
              case 3:
                return _context14.a(2);
            }
          }, _callee13, this, [[0, 2]]);
        }));
        function request(_x20) {
          return _request.apply(this, arguments);
        }
        return request;
      }()
    }, {
      key: "mapQueryEngineResult",
      value: function mapQueryEngineResult(_ref42, n) {
        var t = _ref42.dataPath,
          r = _ref42.unpacker;
        var i = n === null || n === void 0 ? void 0 : n.data,
          o = this.unpack(i, t, r);
        return y.env.PRISMA_CLIENT_GET_TIME ? {
          data: o
        } : o;
      }
    }, {
      key: "handleAndLogRequestError",
      value: function handleAndLogRequestError(t) {
        try {
          this.handleRequestError(t);
        } catch (r) {
          throw this.logEmitter && this.logEmitter.emit("error", {
            message: r.message,
            target: t.clientMethod,
            timestamp: new Date()
          }), r;
        }
      }
    }, {
      key: "handleRequestError",
      value: function handleRequestError(_ref43) {
        var t = _ref43.error,
          r = _ref43.clientMethod,
          n = _ref43.callsite,
          i = _ref43.transaction,
          o = _ref43.args,
          s = _ref43.modelName,
          a = _ref43.globalOmit;
        if (dp(t), hp(t, i)) throw t;
        if (t instanceof se && yp(t)) {
          var d = Xs(t.meta);
          Fr({
            args: o,
            errors: [d],
            callsite: n,
            errorFormat: this.client._errorFormat,
            originalMethod: r,
            clientVersion: this.client._clientVersion,
            globalOmit: a
          });
        }
        var l = t.message;
        if (n && (l = Cr({
          callsite: n,
          originalMethod: r,
          isPanic: t.isPanic,
          showColors: this.client._errorFormat === "pretty",
          message: l
        })), l = this.sanitizeMessage(l), t.code) {
          var _d3 = s ? _objectSpread({
            modelName: s
          }, t.meta) : t.meta;
          throw new se(l, {
            code: t.code,
            clientVersion: this.client._clientVersion,
            meta: _d3,
            batchRequestIdx: t.batchRequestIdx
          });
        } else {
          if (t.isPanic) throw new Ce(l, this.client._clientVersion);
          if (t instanceof ae) throw new ae(l, {
            clientVersion: this.client._clientVersion,
            batchRequestIdx: t.batchRequestIdx
          });
          if (t instanceof Q) throw new Q(l, this.client._clientVersion);
          if (t instanceof Ce) throw new Ce(l, this.client._clientVersion);
        }
        throw t.clientVersion = this.client._clientVersion, t;
      }
    }, {
      key: "sanitizeMessage",
      value: function sanitizeMessage(t) {
        return this.client._errorFormat && this.client._errorFormat !== "pretty" ? En(t) : t;
      }
    }, {
      key: "unpack",
      value: function unpack(t, r, n) {
        if (!t || (t.data && (t = t.data), !t)) return t;
        var i = Object.keys(t)[0],
          o = Object.values(t)[0],
          s = r.filter(function (d) {
            return d !== "select" && d !== "include";
          }),
          a = Vn(o, s),
          l = i === "queryRaw" ? oi(a) : $t(a);
        return n ? n(l) : l;
      }
    }, {
      key: Symbol.toStringTag,
      get: function get() {
        return "RequestHandler";
      }
    }]);
  }();
function gp(e) {
  if (e) {
    if (e.kind === "batch") return {
      kind: "batch",
      options: {
        isolationLevel: e.isolationLevel
      }
    };
    if (e.kind === "itx") return {
      kind: "itx",
      options: Zs(e)
    };
    Ue(e, "Unknown transaction kind");
  }
}
function Zs(e) {
  return {
    id: e.id,
    payload: e.payload
  };
}
function hp(e, t) {
  return zr(e) && (t === null || t === void 0 ? void 0 : t.kind) === "batch" && e.batchRequestIdx !== t.index;
}
function yp(e) {
  return e.code === "P2009" || e.code === "P2012";
}
function Xs(e) {
  if (e.kind === "Union") return {
    kind: "Union",
    errors: e.errors.map(Xs)
  };
  if (Array.isArray(e.selectionPath)) {
    var _e$selectionPath = _toArray(e.selectionPath),
      t = _arrayLikeToArray(_e$selectionPath).slice(1);
    return _objectSpread(_objectSpread({}, e), {}, {
      selectionPath: t
    });
  }
  return e;
}
f();
u();
c();
p();
m();
var ea = As;
f();
u();
c();
p();
m();
var oa = Qe(Sn());
f();
u();
c();
p();
m();
var q = /*#__PURE__*/function (_Error7) {
  function q(t) {
    var _this48;
    _classCallCheck(this, q);
    _this48 = _callSuper(this, q, [t + "\nRead more at https://pris.ly/d/client-constructor"]), _this48.name = "PrismaClientConstructorValidationError";
    return _this48;
  }
  _inherits(q, _Error7);
  return _createClass(q, [{
    key: Symbol.toStringTag,
    get: function get() {
      return "PrismaClientConstructorValidationError";
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(Error));
N(q, "PrismaClientConstructorValidationError");
var ta = ["datasources", "datasourceUrl", "errorFormat", "adapter", "log", "transactionOptions", "omit", "__internal"],
  ra = ["pretty", "colorless", "minimal"],
  na = ["info", "query", "warn", "error"],
  wp = {
    datasources: function datasources(e, _ref44) {
      var t = _ref44.datasourceNames;
      if (e) {
        if (_typeof(e) != "object" || Array.isArray(e)) throw new q("Invalid value ".concat(JSON.stringify(e), " for \"datasources\" provided to PrismaClient constructor"));
        for (var _i15 = 0, _Object$entries6 = Object.entries(e); _i15 < _Object$entries6.length; _i15++) {
          var _Object$entries6$_i = _slicedToArray(_Object$entries6[_i15], 2),
            r = _Object$entries6$_i[0],
            n = _Object$entries6$_i[1];
          if (!t.includes(r)) {
            var i = Et(r, t) || " Available datasources: ".concat(t.join(", "));
            throw new q("Unknown datasource ".concat(r, " provided to PrismaClient constructor.").concat(i));
          }
          if (_typeof(n) != "object" || Array.isArray(n)) throw new q("Invalid value ".concat(JSON.stringify(e), " for datasource \"").concat(r, "\" provided to PrismaClient constructor.\nIt should have this form: { url: \"CONNECTION_STRING\" }"));
          if (n && _typeof(n) == "object") for (var _i16 = 0, _Object$entries7 = Object.entries(n); _i16 < _Object$entries7.length; _i16++) {
            var _Object$entries7$_i = _slicedToArray(_Object$entries7[_i16], 2),
              _i17 = _Object$entries7$_i[0],
              o = _Object$entries7$_i[1];
            if (_i17 !== "url") throw new q("Invalid value ".concat(JSON.stringify(e), " for datasource \"").concat(r, "\" provided to PrismaClient constructor.\nIt should have this form: { url: \"CONNECTION_STRING\" }"));
            if (typeof o != "string") throw new q("Invalid value ".concat(JSON.stringify(o), " for datasource \"").concat(r, "\" provided to PrismaClient constructor.\nIt should have this form: { url: \"CONNECTION_STRING\" }"));
          }
        }
      }
    },
    adapter: function adapter(e, t) {
      if (!e && Ze(t.generator) === "client") throw new q('Using engine type "client" requires a driver adapter to be provided to PrismaClient constructor.');
      if (e !== null) {
        if (e === void 0) throw new q('"adapter" property must not be undefined, use null to conditionally disable driver adapters.');
        if (Ze(t.generator) === "binary") throw new q('Cannot use a driver adapter with the "binary" Query Engine. Please use the "library" Query Engine.');
      }
    },
    datasourceUrl: function datasourceUrl(e) {
      if (_typeof(e) < "u" && typeof e != "string") throw new q("Invalid value ".concat(JSON.stringify(e), " for \"datasourceUrl\" provided to PrismaClient constructor.\nExpected string or undefined."));
    },
    errorFormat: function errorFormat(e) {
      if (e) {
        if (typeof e != "string") throw new q("Invalid value ".concat(JSON.stringify(e), " for \"errorFormat\" provided to PrismaClient constructor."));
        if (!ra.includes(e)) {
          var t = Et(e, ra);
          throw new q("Invalid errorFormat ".concat(e, " provided to PrismaClient constructor.").concat(t));
        }
      }
    },
    log: function log(e) {
      if (!e) return;
      if (!Array.isArray(e)) throw new q("Invalid value ".concat(JSON.stringify(e), " for \"log\" provided to PrismaClient constructor."));
      function t(r) {
        if (typeof r == "string" && !na.includes(r)) {
          var n = Et(r, na);
          throw new q("Invalid log level \"".concat(r, "\" provided to PrismaClient constructor.").concat(n));
        }
      }
      var _iterator25 = _createForOfIteratorHelper(e),
        _step25;
      try {
        for (_iterator25.s(); !(_step25 = _iterator25.n()).done;) {
          var r = _step25.value;
          t(r);
          var n = {
            level: t,
            emit: function emit(i) {
              var o = ["stdout", "event"];
              if (!o.includes(i)) {
                var s = Et(i, o);
                throw new q("Invalid value ".concat(JSON.stringify(i), " for \"emit\" in logLevel provided to PrismaClient constructor.").concat(s));
              }
            }
          };
          if (r && _typeof(r) == "object") for (var _i18 = 0, _Object$entries8 = Object.entries(r); _i18 < _Object$entries8.length; _i18++) {
            var _Object$entries8$_i = _slicedToArray(_Object$entries8[_i18], 2),
              i = _Object$entries8$_i[0],
              o = _Object$entries8$_i[1];
            if (n[i]) n[i](o);else throw new q("Invalid property ".concat(i, " for \"log\" provided to PrismaClient constructor"));
          }
        }
      } catch (err) {
        _iterator25.e(err);
      } finally {
        _iterator25.f();
      }
    },
    transactionOptions: function transactionOptions(e) {
      if (!e) return;
      var t = e.maxWait;
      if (t != null && t <= 0) throw new q("Invalid value ".concat(t, " for maxWait in \"transactionOptions\" provided to PrismaClient constructor. maxWait needs to be greater than 0"));
      var r = e.timeout;
      if (r != null && r <= 0) throw new q("Invalid value ".concat(r, " for timeout in \"transactionOptions\" provided to PrismaClient constructor. timeout needs to be greater than 0"));
    },
    omit: function omit(e, t) {
      if (_typeof(e) != "object") throw new q('"omit" option is expected to be an object.');
      if (e === null) throw new q('"omit" option can not be `null`');
      var r = [];
      for (var _i19 = 0, _Object$entries9 = Object.entries(e); _i19 < _Object$entries9.length; _i19++) {
        var _Object$entries9$_i = _slicedToArray(_Object$entries9[_i19], 2),
          n = _Object$entries9$_i[0],
          i = _Object$entries9$_i[1];
        var o = bp(n, t.runtimeDataModel);
        if (!o) {
          r.push({
            kind: "UnknownModel",
            modelKey: n
          });
          continue;
        }
        var _loop5 = function _loop5() {
            var _Object$entries0$_i = _slicedToArray(_Object$entries0[_i20], 2),
              s = _Object$entries0$_i[0],
              a = _Object$entries0$_i[1];
            var l = o.fields.find(function (d) {
              return d.name === s;
            });
            if (!l) {
              r.push({
                kind: "UnknownField",
                modelKey: n,
                fieldName: s
              });
              return 0; // continue
            }
            if (l.relationName) {
              r.push({
                kind: "RelationInOmit",
                modelKey: n,
                fieldName: s
              });
              return 0; // continue
            }
            typeof a != "boolean" && r.push({
              kind: "InvalidFieldValue",
              modelKey: n,
              fieldName: s
            });
          },
          _ret3;
        for (var _i20 = 0, _Object$entries0 = Object.entries(i); _i20 < _Object$entries0.length; _i20++) {
          _ret3 = _loop5();
          if (_ret3 === 0) continue;
        }
      }
      if (r.length > 0) throw new q(xp(e, r));
    },
    __internal: function __internal(e) {
      if (!e) return;
      var t = ["debug", "engine", "configOverride"];
      if (_typeof(e) != "object") throw new q("Invalid value ".concat(JSON.stringify(e), " for \"__internal\" to PrismaClient constructor"));
      for (var _i21 = 0, _Object$entries1 = Object.entries(e); _i21 < _Object$entries1.length; _i21++) {
        var _Object$entries1$_i = _slicedToArray(_Object$entries1[_i21], 1),
          r = _Object$entries1$_i[0];
        if (!t.includes(r)) {
          var n = Et(r, t);
          throw new q("Invalid property ".concat(JSON.stringify(r), " for \"__internal\" provided to PrismaClient constructor.").concat(n));
        }
      }
    }
  };
function sa(e, t) {
  for (var _i22 = 0, _Object$entries10 = Object.entries(e); _i22 < _Object$entries10.length; _i22++) {
    var _Object$entries10$_i = _slicedToArray(_Object$entries10[_i22], 2),
      r = _Object$entries10$_i[0],
      n = _Object$entries10$_i[1];
    if (!ta.includes(r)) {
      var i = Et(r, ta);
      throw new q("Unknown property ".concat(r, " provided to PrismaClient constructor.").concat(i));
    }
    wp[r](n, t);
  }
  if (e.datasourceUrl && e.datasources) throw new q('Can not use "datasourceUrl" and "datasources" options at the same time. Pick one of them');
}
function Et(e, t) {
  if (t.length === 0 || typeof e != "string") return "";
  var r = Ep(e, t);
  return r ? " Did you mean \"".concat(r, "\"?") : "";
}
function Ep(e, t) {
  if (t.length === 0) return null;
  var r = t.map(function (i) {
    return {
      value: i,
      distance: (0, oa["default"])(e, i)
    };
  });
  r.sort(function (i, o) {
    return i.distance < o.distance ? -1 : 1;
  });
  var n = r[0];
  return n.distance < 3 ? n.value : null;
}
function bp(e, t) {
  var _ia;
  return (_ia = ia(t.models, e)) !== null && _ia !== void 0 ? _ia : ia(t.types, e);
}
function ia(e, t) {
  var r = Object.keys(e).find(function (n) {
    return Se(n) === t;
  });
  if (r) return e[r];
}
function xp(e, t) {
  var r = ut(e);
  var _iterator26 = _createForOfIteratorHelper(t),
    _step26;
  try {
    var _loop6 = function _loop6() {
      var _r$arguments$getField, _r$arguments$getDeepF, _r$arguments$getDeepF2, _r$arguments$getDeepF3;
      var o = _step26.value;
      switch (o.kind) {
        case "UnknownModel":
          (_r$arguments$getField = r.arguments.getField(o.modelKey)) !== null && _r$arguments$getField !== void 0 && _r$arguments$getField.markAsError(), r.addErrorMessage(function () {
            return "Unknown model name: ".concat(o.modelKey, ".");
          });
          break;
        case "UnknownField":
          (_r$arguments$getDeepF = r.arguments.getDeepField([o.modelKey, o.fieldName])) !== null && _r$arguments$getDeepF !== void 0 && _r$arguments$getDeepF.markAsError(), r.addErrorMessage(function () {
            return "Model \"".concat(o.modelKey, "\" does not have a field named \"").concat(o.fieldName, "\".");
          });
          break;
        case "RelationInOmit":
          (_r$arguments$getDeepF2 = r.arguments.getDeepField([o.modelKey, o.fieldName])) !== null && _r$arguments$getDeepF2 !== void 0 && _r$arguments$getDeepF2.markAsError(), r.addErrorMessage(function () {
            return 'Relations are already excluded by default and can not be specified in "omit".';
          });
          break;
        case "InvalidFieldValue":
          (_r$arguments$getDeepF3 = r.arguments.getDeepFieldValue([o.modelKey, o.fieldName])) !== null && _r$arguments$getDeepF3 !== void 0 && _r$arguments$getDeepF3.markAsError(), r.addErrorMessage(function () {
            return "Omit field option value must be a boolean.";
          });
          break;
      }
    };
    for (_iterator26.s(); !(_step26 = _iterator26.n()).done;) {
      _loop6();
    }
  } catch (err) {
    _iterator26.e(err);
  } finally {
    _iterator26.f();
  }
  var _Nr2 = Nr(r, "colorless"),
    n = _Nr2.message,
    i = _Nr2.args;
  return "Error validating \"omit\" option:\n\n".concat(i, "\n\n").concat(n);
}
f();
u();
c();
p();
m();
function aa(e) {
  return e.length === 0 ? Promise.resolve([]) : new Promise(function (t, r) {
    var n = new Array(e.length),
      i = null,
      o = !1,
      s = 0,
      a = function a() {
        o || (s++, s === e.length && (o = !0, i ? r(i) : t(n)));
      },
      l = function l(d) {
        o || (o = !0, r(d));
      };
    var _loop7 = function _loop7(d) {
      e[d].then(function (g) {
        n[d] = g, a();
      }, function (g) {
        if (!zr(g)) {
          l(g);
          return;
        }
        g.batchRequestIdx === d ? l(g) : (i || (i = g), a());
      });
    };
    for (var d = 0; d < e.length; d++) {
      _loop7(d);
    }
  });
}
var Fe = Z("prisma:client");
(typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) == "object" && (globalThis.NODE_CLIENT = !0);
var Pp = {
    requestArgsToMiddlewareArgs: function requestArgsToMiddlewareArgs(e) {
      return e;
    },
    middlewareArgsToRequestArgs: function middlewareArgsToRequestArgs(e) {
      return e;
    }
  },
  vp = Symbol["for"]("prisma.client.transaction.id"),
  Tp = {
    id: 0,
    nextId: function nextId() {
      return ++this.id;
    }
  };
function Ap(e) {
  var t = /*#__PURE__*/function () {
    function t(n) {
      var _n$__internal$configO,
        _n$__internal,
        _n$__internal$configO2,
        _e$clientVersion,
        _e$injectableEdgeEnv,
        _e12,
        _this49 = this;
      _classCallCheck(this, t);
      _defineProperty(this, "_originalClient", this);
      _defineProperty(this, "_runtimeDataModel", void 0);
      _defineProperty(this, "_requestHandler", void 0);
      _defineProperty(this, "_connectionPromise", void 0);
      _defineProperty(this, "_disconnectionPromise", void 0);
      _defineProperty(this, "_engineConfig", void 0);
      _defineProperty(this, "_accelerateEngineConfig", void 0);
      _defineProperty(this, "_clientVersion", void 0);
      _defineProperty(this, "_errorFormat", void 0);
      _defineProperty(this, "_tracingHelper", void 0);
      _defineProperty(this, "_previewFeatures", void 0);
      _defineProperty(this, "_activeProvider", void 0);
      _defineProperty(this, "_globalOmit", void 0);
      _defineProperty(this, "_extensions", void 0);
      _defineProperty(this, "_engine", void 0);
      _defineProperty(this, "_appliedParent", void 0);
      _defineProperty(this, "_createPrismaPromise", ti());
      _defineProperty(this, "$metrics", new Lt(this));
      _defineProperty(this, "$extends", ls);
      e = (_n$__internal$configO = n === null || n === void 0 || (_n$__internal = n.__internal) === null || _n$__internal === void 0 || (_n$__internal$configO2 = _n$__internal.configOverride) === null || _n$__internal$configO2 === void 0 ? void 0 : _n$__internal$configO2.call(_n$__internal, e)) !== null && _n$__internal$configO !== void 0 ? _n$__internal$configO : e, Ps(e), n && sa(n, e);
      var i = new Vr().on("error", function () {});
      this._extensions = ct.empty(), this._previewFeatures = Ls(e), this._clientVersion = (_e$clientVersion = e.clientVersion) !== null && _e$clientVersion !== void 0 ? _e$clientVersion : ea, this._activeProvider = e.activeProvider, this._globalOmit = n === null || n === void 0 ? void 0 : n.omit, this._tracingHelper = Ws();
      var o = e.relativeEnvPaths && {
          rootEnvPath: e.relativeEnvPaths.rootEnvPath && pr.resolve(e.dirname, e.relativeEnvPaths.rootEnvPath),
          schemaEnvPath: e.relativeEnvPaths.schemaEnvPath && pr.resolve(e.dirname, e.relativeEnvPaths.schemaEnvPath)
        },
        s;
      if (n !== null && n !== void 0 && n.adapter) {
        s = n.adapter;
        var l = e.activeProvider === "postgresql" || e.activeProvider === "cockroachdb" ? "postgres" : e.activeProvider;
        if (s.provider !== l) throw new Q("The Driver Adapter `".concat(s.adapterName, "`, based on `").concat(s.provider, "`, is not compatible with the provider `").concat(l, "` specified in the Prisma schema."), this._clientVersion);
        if (n.datasources || n.datasourceUrl !== void 0) throw new Q("Custom datasource configuration is not compatible with Prisma Driver Adapters. Please define the database connection string directly in the Driver Adapter configuration.", this._clientVersion);
      }
      var a = (_e$injectableEdgeEnv = (_e12 = e).injectableEdgeEnv) === null || _e$injectableEdgeEnv === void 0 ? void 0 : _e$injectableEdgeEnv.call(_e12);
      try {
        var _l5$__internal, _T$binaryPath, _a$parsed, _l5$transactionOption, _l5$transactionOption2, _l5$transactionOption3, _l5$transactionOption4, _l5$transactionOption5;
        var _l5 = n !== null && n !== void 0 ? n : {},
          d = (_l5$__internal = _l5.__internal) !== null && _l5$__internal !== void 0 ? _l5$__internal : {},
          g = d.debug === !0;
        g && Z.enable("prisma:client");
        var h = pr.resolve(e.dirname, e.relativePath);
        ji.existsSync(h) || (h = e.dirname), Fe("dirname", e.dirname), Fe("relativePath", e.relativePath), Fe("cwd", h);
        var T = d.engine || {};
        if (_l5.errorFormat ? this._errorFormat = _l5.errorFormat : y.env.NODE_ENV === "production" ? this._errorFormat = "minimal" : y.env.NO_COLOR ? this._errorFormat = "colorless" : this._errorFormat = "colorless", this._runtimeDataModel = e.runtimeDataModel, this._engineConfig = {
          cwd: h,
          dirname: e.dirname,
          enableDebugLogs: g,
          allowTriggerPanic: T.allowTriggerPanic,
          prismaPath: (_T$binaryPath = T.binaryPath) !== null && _T$binaryPath !== void 0 ? _T$binaryPath : void 0,
          engineEndpoint: T.endpoint,
          generator: e.generator,
          showColors: this._errorFormat === "pretty",
          logLevel: _l5.log && zs(_l5.log),
          logQueries: _l5.log && !!(typeof _l5.log == "string" ? _l5.log === "query" : _l5.log.find(function (I) {
            return typeof I == "string" ? I === "query" : I.level === "query";
          })),
          env: (_a$parsed = a === null || a === void 0 ? void 0 : a.parsed) !== null && _a$parsed !== void 0 ? _a$parsed : {},
          flags: [],
          engineWasm: e.engineWasm,
          compilerWasm: e.compilerWasm,
          clientVersion: e.clientVersion,
          engineVersion: e.engineVersion,
          previewFeatures: this._previewFeatures,
          activeProvider: e.activeProvider,
          inlineSchema: e.inlineSchema,
          overrideDatasources: vs(_l5, e.datasourceNames),
          inlineDatasources: e.inlineDatasources,
          inlineSchemaHash: e.inlineSchemaHash,
          tracingHelper: this._tracingHelper,
          transactionOptions: {
            maxWait: (_l5$transactionOption = (_l5$transactionOption2 = _l5.transactionOptions) === null || _l5$transactionOption2 === void 0 ? void 0 : _l5$transactionOption2.maxWait) !== null && _l5$transactionOption !== void 0 ? _l5$transactionOption : 2e3,
            timeout: (_l5$transactionOption3 = (_l5$transactionOption4 = _l5.transactionOptions) === null || _l5$transactionOption4 === void 0 ? void 0 : _l5$transactionOption4.timeout) !== null && _l5$transactionOption3 !== void 0 ? _l5$transactionOption3 : 5e3,
            isolationLevel: (_l5$transactionOption5 = _l5.transactionOptions) === null || _l5$transactionOption5 === void 0 ? void 0 : _l5$transactionOption5.isolationLevel
          },
          logEmitter: i,
          isBundled: e.isBundled,
          adapter: s
        }, this._accelerateEngineConfig = _objectSpread(_objectSpread({}, this._engineConfig), {}, {
          accelerateUtils: {
            resolveDatasourceUrl: ft,
            getBatchRequestPayload: Gr,
            prismaGraphQLToJSError: Jr,
            PrismaClientUnknownRequestError: ae,
            PrismaClientInitializationError: Q,
            PrismaClientKnownRequestError: se,
            debug: Z("prisma:client:accelerateEngine"),
            engineVersion: ua.version,
            clientVersion: e.clientVersion
          }
        }), Fe("clientVersion", e.clientVersion), this._engine = Fs(e, this._engineConfig), this._requestHandler = new Zr(this, i), _l5.log) {
          var _iterator27 = _createForOfIteratorHelper(_l5.log),
            _step27;
          try {
            var _loop8 = function _loop8() {
              var I = _step27.value;
              var S = typeof I == "string" ? I : I.emit === "stdout" ? I.level : null;
              S && _this49.$on(S, function (C) {
                var _Tt$tags$S;
                Tt.log("".concat((_Tt$tags$S = Tt.tags[S]) !== null && _Tt$tags$S !== void 0 ? _Tt$tags$S : ""), C.message || C.query);
              });
            };
            for (_iterator27.s(); !(_step27 = _iterator27.n()).done;) {
              _loop8();
            }
          } catch (err) {
            _iterator27.e(err);
          } finally {
            _iterator27.f();
          }
        }
      } catch (l) {
        throw l.clientVersion = this._clientVersion, l;
      }
      return this._appliedParent = qt(this);
    }
    return _createClass(t, [{
      key: Symbol.toStringTag,
      get: function get() {
        return "PrismaClient";
      }
    }, {
      key: "$on",
      value: function $on(n, i) {
        return n === "beforeExit" ? this._engine.onBeforeExit(i) : n && this._engineConfig.logEmitter.on(n, i), this;
      }
    }, {
      key: "$connect",
      value: function $connect() {
        try {
          return this._engine.start();
        } catch (n) {
          throw n.clientVersion = this._clientVersion, n;
        }
      }
    }, {
      key: "$disconnect",
      value: function () {
        var _$disconnect = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14() {
          var _t15;
          return _regenerator().w(function (_context15) {
            while (1) switch (_context15.p = _context15.n) {
              case 0:
                _context15.p = 0;
                _context15.n = 1;
                return this._engine.stop();
              case 1:
                _context15.n = 3;
                break;
              case 2:
                _context15.p = 2;
                _t15 = _context15.v;
                throw _t15.clientVersion = this._clientVersion, _t15;
              case 3:
                _context15.p = 3;
                $i();
                return _context15.f(3);
              case 4:
                return _context15.a(2);
            }
          }, _callee14, this, [[0, 2, 3, 4]]);
        }));
        function $disconnect() {
          return _$disconnect.apply(this, arguments);
        }
        return $disconnect;
      }()
    }, {
      key: "$executeRawInternal",
      value: function $executeRawInternal(n, i, o, s) {
        var a = this._activeProvider;
        return this._request({
          action: "executeRaw",
          args: o,
          transaction: n,
          clientMethod: i,
          argsMapper: ei({
            clientMethod: i,
            activeProvider: a
          }),
          callsite: Ne(this._errorFormat),
          dataPath: [],
          middlewareArgsMapper: s
        });
      }
    }, {
      key: "$executeRaw",
      value: function $executeRaw(n) {
        var _this50 = this;
        for (var _len17 = arguments.length, i = new Array(_len17 > 1 ? _len17 - 1 : 0), _key17 = 1; _key17 < _len17; _key17++) {
          i[_key17 - 1] = arguments[_key17];
        }
        return this._createPrismaPromise(function (o) {
          if (n.raw !== void 0 || n.sql !== void 0) {
            var _la = la(n, i),
              _la2 = _slicedToArray(_la, 2),
              s = _la2[0],
              a = _la2[1];
            return Xn(_this50._activeProvider, s.text, s.values, Array.isArray(n) ? "prisma.$executeRaw`<SQL>`" : "prisma.$executeRaw(sql`<SQL>`)"), _this50.$executeRawInternal(o, "$executeRaw", s, a);
          }
          throw new ee("`$executeRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#executeraw\n", {
            clientVersion: _this50._clientVersion
          });
        });
      }
    }, {
      key: "$executeRawUnsafe",
      value: function $executeRawUnsafe(n) {
        var _this51 = this;
        for (var _len18 = arguments.length, i = new Array(_len18 > 1 ? _len18 - 1 : 0), _key18 = 1; _key18 < _len18; _key18++) {
          i[_key18 - 1] = arguments[_key18];
        }
        return this._createPrismaPromise(function (o) {
          return Xn(_this51._activeProvider, n, i, "prisma.$executeRawUnsafe(<SQL>, [...values])"), _this51.$executeRawInternal(o, "$executeRawUnsafe", [n].concat(i));
        });
      }
    }, {
      key: "$runCommandRaw",
      value: function $runCommandRaw(n) {
        var _this52 = this;
        if (e.activeProvider !== "mongodb") throw new ee("The ".concat(e.activeProvider, " provider does not support $runCommandRaw. Use the mongodb provider."), {
          clientVersion: this._clientVersion
        });
        return this._createPrismaPromise(function (i) {
          return _this52._request({
            args: n,
            clientMethod: "$runCommandRaw",
            dataPath: [],
            action: "runCommandRaw",
            argsMapper: Us,
            callsite: Ne(_this52._errorFormat),
            transaction: i
          });
        });
      }
    }, {
      key: "$queryRawInternal",
      value: function () {
        var _$queryRawInternal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15(n, i, o, s) {
          var a;
          return _regenerator().w(function (_context16) {
            while (1) switch (_context16.n) {
              case 0:
                a = this._activeProvider;
                return _context16.a(2, this._request({
                  action: "queryRaw",
                  args: o,
                  transaction: n,
                  clientMethod: i,
                  argsMapper: ei({
                    clientMethod: i,
                    activeProvider: a
                  }),
                  callsite: Ne(this._errorFormat),
                  dataPath: [],
                  middlewareArgsMapper: s
                }));
            }
          }, _callee15, this);
        }));
        function $queryRawInternal(_x21, _x22, _x23, _x24) {
          return _$queryRawInternal.apply(this, arguments);
        }
        return $queryRawInternal;
      }()
    }, {
      key: "$queryRaw",
      value: function $queryRaw(n) {
        var _this53 = this;
        for (var _len19 = arguments.length, i = new Array(_len19 > 1 ? _len19 - 1 : 0), _key19 = 1; _key19 < _len19; _key19++) {
          i[_key19 - 1] = arguments[_key19];
        }
        return this._createPrismaPromise(function (o) {
          if (n.raw !== void 0 || n.sql !== void 0) return _this53.$queryRawInternal.apply(_this53, [o, "$queryRaw"].concat(_toConsumableArray(la(n, i))));
          throw new ee("`$queryRaw` is a tag function, please use it like the following:\n```\nconst result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`\n```\n\nOr read our docs at https://www.prisma.io/docs/concepts/components/prisma-client/raw-database-access#queryraw\n", {
            clientVersion: _this53._clientVersion
          });
        });
      }
    }, {
      key: "$queryRawTyped",
      value: function $queryRawTyped(n) {
        var _this54 = this;
        return this._createPrismaPromise(function (i) {
          if (!_this54._hasPreviewFlag("typedSql")) throw new ee("`typedSql` preview feature must be enabled in order to access $queryRawTyped API", {
            clientVersion: _this54._clientVersion
          });
          return _this54.$queryRawInternal(i, "$queryRawTyped", n);
        });
      }
    }, {
      key: "$queryRawUnsafe",
      value: function $queryRawUnsafe(n) {
        var _this55 = this;
        for (var _len20 = arguments.length, i = new Array(_len20 > 1 ? _len20 - 1 : 0), _key20 = 1; _key20 < _len20; _key20++) {
          i[_key20 - 1] = arguments[_key20];
        }
        return this._createPrismaPromise(function (o) {
          return _this55.$queryRawInternal(o, "$queryRawUnsafe", [n].concat(i));
        });
      }
    }, {
      key: "_transactionWithArray",
      value: function _transactionWithArray(_ref45) {
        var _this56 = this;
        var n = _ref45.promises,
          i = _ref45.options;
        var o = Tp.nextId(),
          s = Hs(n.length),
          a = n.map(function (l, d) {
            var _i$isolationLevel, _l$requestTransaction, _l$requestTransaction2;
            if ((l === null || l === void 0 ? void 0 : l[Symbol.toStringTag]) !== "PrismaPromise") throw new Error("All elements of the array need to be Prisma Client promises. Hint: Please make sure you are not awaiting the Prisma client calls you intended to pass in the $transaction function.");
            var g = (_i$isolationLevel = i === null || i === void 0 ? void 0 : i.isolationLevel) !== null && _i$isolationLevel !== void 0 ? _i$isolationLevel : _this56._engineConfig.transactionOptions.isolationLevel,
              h = {
                kind: "batch",
                id: o,
                index: d,
                isolationLevel: g,
                lock: s
              };
            return (_l$requestTransaction = (_l$requestTransaction2 = l.requestTransaction) === null || _l$requestTransaction2 === void 0 ? void 0 : _l$requestTransaction2.call(l, h)) !== null && _l$requestTransaction !== void 0 ? _l$requestTransaction : l;
          });
        return aa(a);
      }
    }, {
      key: "_transactionWithCallback",
      value: function () {
        var _transactionWithCallback2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(_ref46) {
          var _i$maxWait, _i$timeout, _i$isolationLevel2;
          var n, i, o, s, a, l, d, _t16;
          return _regenerator().w(function (_context17) {
            while (1) switch (_context17.p = _context17.n) {
              case 0:
                n = _ref46.callback, i = _ref46.options;
                o = {
                  traceparent: this._tracingHelper.getTraceParent()
                };
                s = {
                  maxWait: (_i$maxWait = i === null || i === void 0 ? void 0 : i.maxWait) !== null && _i$maxWait !== void 0 ? _i$maxWait : this._engineConfig.transactionOptions.maxWait,
                  timeout: (_i$timeout = i === null || i === void 0 ? void 0 : i.timeout) !== null && _i$timeout !== void 0 ? _i$timeout : this._engineConfig.transactionOptions.timeout,
                  isolationLevel: (_i$isolationLevel2 = i === null || i === void 0 ? void 0 : i.isolationLevel) !== null && _i$isolationLevel2 !== void 0 ? _i$isolationLevel2 : this._engineConfig.transactionOptions.isolationLevel
                };
                _context17.n = 1;
                return this._engine.transaction("start", o, s);
              case 1:
                a = _context17.v;
                _context17.p = 2;
                d = _objectSpread({
                  kind: "itx"
                }, a);
                _context17.n = 3;
                return n(this._createItxClient(d));
              case 3:
                l = _context17.v;
                _context17.n = 4;
                return this._engine.transaction("commit", o, a);
              case 4:
                _context17.n = 7;
                break;
              case 5:
                _context17.p = 5;
                _t16 = _context17.v;
                _context17.n = 6;
                return this._engine.transaction("rollback", o, a)["catch"](function () {});
              case 6:
                throw _t16;
              case 7:
                return _context17.a(2, l);
            }
          }, _callee16, this, [[2, 5]]);
        }));
        function _transactionWithCallback(_x25) {
          return _transactionWithCallback2.apply(this, arguments);
        }
        return _transactionWithCallback;
      }()
    }, {
      key: "_createItxClient",
      value: function _createItxClient(n) {
        var _this57 = this;
        return me(qt(me(as(this), [te("_appliedParent", function () {
          return _this57._appliedParent._createItxClient(n);
        }), te("_createPrismaPromise", function () {
          return ti(n);
        }), te(vp, function () {
          return n.id;
        })])), [pt(ms)]);
      }
    }, {
      key: "$transaction",
      value: function $transaction(n, i) {
        var _this$_engineConfig$a,
          _this58 = this;
        var o;
        typeof n == "function" ? ((_this$_engineConfig$a = this._engineConfig.adapter) === null || _this$_engineConfig$a === void 0 ? void 0 : _this$_engineConfig$a.adapterName) === "@prisma/adapter-d1" ? o = function o() {
          throw new Error("Cloudflare D1 does not support interactive transactions. We recommend you to refactor your queries with that limitation in mind, and use batch transactions with `prisma.$transactions([])` where applicable.");
        } : o = function o() {
          return _this58._transactionWithCallback({
            callback: n,
            options: i
          });
        } : o = function o() {
          return _this58._transactionWithArray({
            promises: n,
            options: i
          });
        };
        var s = {
          name: "transaction",
          attributes: {
            method: "$transaction"
          }
        };
        return this._tracingHelper.runInChildSpan(s, o);
      }
    }, {
      key: "_request",
      value: function _request(n) {
        var _n$middlewareArgsMapp,
          _this59 = this;
        n.otelParentCtx = this._tracingHelper.getActiveContext();
        var i = (_n$middlewareArgsMapp = n.middlewareArgsMapper) !== null && _n$middlewareArgsMapp !== void 0 ? _n$middlewareArgsMapp : Pp,
          o = {
            args: i.requestArgsToMiddlewareArgs(n.args),
            dataPath: n.dataPath,
            runInTransaction: !!n.transaction,
            action: n.action,
            model: n.model
          },
          s = {
            operation: {
              name: "operation",
              attributes: {
                method: o.action,
                model: o.model,
                name: o.model ? "".concat(o.model, ".").concat(o.action) : o.action
              }
            }
          },
          a = /*#__PURE__*/function () {
            var _ref47 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17(l) {
              var d, g, h, T, I;
              return _regenerator().w(function (_context18) {
                while (1) switch (_context18.n) {
                  case 0:
                    d = l.runInTransaction, g = l.args, h = _objectWithoutProperties(l, _excluded4), T = _objectSpread(_objectSpread({}, n), h);
                    g && (T.args = i.middlewareArgsToRequestArgs(g)), n.transaction !== void 0 && d === !1 && delete T.transaction;
                    _context18.n = 1;
                    return hs(_this59, T);
                  case 1:
                    I = _context18.v;
                    return _context18.a(2, T.model ? ps({
                      result: I,
                      modelName: T.model,
                      args: T.args,
                      extensions: _this59._extensions,
                      runtimeDataModel: _this59._runtimeDataModel,
                      globalOmit: _this59._globalOmit
                    }) : I);
                }
              }, _callee17);
            }));
            return function a(_x26) {
              return _ref47.apply(this, arguments);
            };
          }();
        return this._tracingHelper.runInChildSpan(s.operation, function () {
          return a(o);
        });
      }
    }, {
      key: "_executeRequest",
      value: function () {
        var _executeRequest2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(_ref48) {
          var _this60 = this;
          var n, i, o, s, a, l, d, g, h, T, I, S, C, _t17, _t18;
          return _regenerator().w(function (_context19) {
            while (1) switch (_context19.p = _context19.n) {
              case 0:
                n = _ref48.args, i = _ref48.clientMethod, o = _ref48.dataPath, s = _ref48.callsite, a = _ref48.action, l = _ref48.model, d = _ref48.argsMapper, g = _ref48.transaction, h = _ref48.unpacker, T = _ref48.otelParentCtx, I = _ref48.customDataProxyFetch;
                _context19.p = 1;
                n = d ? d(n) : n;
                S = {
                  name: "serialize"
                }, C = this._tracingHelper.runInChildSpan(S, function () {
                  return Fn({
                    modelName: l,
                    runtimeDataModel: _this60._runtimeDataModel,
                    action: a,
                    args: n,
                    clientMethod: i,
                    callsite: s,
                    extensions: _this60._extensions,
                    errorFormat: _this60._errorFormat,
                    clientVersion: _this60._clientVersion,
                    previewFeatures: _this60._previewFeatures,
                    globalOmit: _this60._globalOmit
                  });
                });
                Z.enabled("prisma:client") && (Fe("Prisma Client call:"), Fe("prisma.".concat(i, "(").concat(Yo(n), ")")), Fe("Generated request:"), Fe(JSON.stringify(C, null, 2) + "\n"));
                _t17 = (g === null || g === void 0 ? void 0 : g.kind) === "batch";
                if (!_t17) {
                  _context19.n = 2;
                  break;
                }
                _context19.n = 2;
                return g.lock;
              case 2:
                return _context19.a(2, this._requestHandler.request({
                  protocolQuery: C,
                  modelName: l,
                  action: a,
                  clientMethod: i,
                  dataPath: o,
                  callsite: s,
                  args: n,
                  extensions: this._extensions,
                  transaction: g,
                  unpacker: h,
                  otelParentCtx: T,
                  otelChildCtx: this._tracingHelper.getActiveContext(),
                  globalOmit: this._globalOmit,
                  customDataProxyFetch: I
                }));
              case 3:
                _context19.p = 3;
                _t18 = _context19.v;
                throw _t18.clientVersion = this._clientVersion, _t18;
              case 4:
                return _context19.a(2);
            }
          }, _callee18, this, [[1, 3]]);
        }));
        function _executeRequest(_x27) {
          return _executeRequest2.apply(this, arguments);
        }
        return _executeRequest;
      }()
    }, {
      key: "_hasPreviewFlag",
      value: function _hasPreviewFlag(n) {
        var _this$_engineConfig$p;
        return !!((_this$_engineConfig$p = this._engineConfig.previewFeatures) !== null && _this$_engineConfig$p !== void 0 && _this$_engineConfig$p.includes(n));
      }
    }, {
      key: "$applyPendingMigrations",
      value: function $applyPendingMigrations() {
        return this._engine.applyPendingMigrations();
      }
    }]);
  }();
  return t;
}
function la(e, t) {
  return Rp(e) ? [new ue(e, t), Js] : [e, Qs];
}
function Rp(e) {
  return Array.isArray(e) && Array.isArray(e.raw);
}
f();
u();
c();
p();
m();
var Cp = new Set(["toJSON", "$$typeof", "asymmetricMatch", Symbol.iterator, Symbol.toStringTag, Symbol.isConcatSpreadable, Symbol.toPrimitive]);
function Sp(e) {
  return new Proxy(e, {
    get: function get(t, r) {
      if (r in t) return t[r];
      if (!Cp.has(r)) throw new TypeError("Invalid enum value: ".concat(String(r)));
    }
  });
}
f();
u();
c();
p();
m();
var export_warnEnvConflicts = exports.warnEnvConflicts = void 0;