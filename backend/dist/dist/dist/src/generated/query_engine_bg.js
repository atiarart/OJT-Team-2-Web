"use strict";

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
function _createForOfIteratorHelper(r, e) {
  var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (!t) {
    if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) {
      t && (r = t);
      var _n = 0,
        F = function F() {};
      return {
        s: F,
        n: function n() {
          return _n >= r.length ? {
            done: !0
          } : {
            done: !1,
            value: r[_n++]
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
var S = Object.defineProperty;
var k = Object.getOwnPropertyDescriptor;
var D = Object.getOwnPropertyNames;
var R = Object.prototype.hasOwnProperty;
var B = function B(e, t) {
    for (var n in t) S(e, n, {
      get: t[n],
      enumerable: !0
    });
  },
  U = function U(e, t, n, o) {
    if (t && _typeof(t) == "object" || typeof t == "function") {
      var _iterator = _createForOfIteratorHelper(D(t)),
        _step;
      try {
        var _loop = function _loop() {
          var _ = _step.value;
          !R.call(e, _) && _ !== n && S(e, _, {
            get: function get() {
              return t[_];
            },
            enumerable: !(o = k(t, _)) || o.enumerable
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
var L = function L(e) {
  return U(S({}, "__esModule", {
    value: !0
  }), e);
};
var Et = {};
B(Et, {
  QueryEngine: function QueryEngine() {
    return Q;
  },
  __wbg_String_8f0eb39a4a4c2f66: function __wbg_String_8f0eb39a4a4c2f66() {
    return H;
  },
  __wbg_buffer_609cc3eee51ed158: function __wbg_buffer_609cc3eee51ed158() {
    return J;
  },
  __wbg_call_672a4d21634d4a24: function __wbg_call_672a4d21634d4a24() {
    return K;
  },
  __wbg_call_7cccdd69e0791ae2: function __wbg_call_7cccdd69e0791ae2() {
    return X;
  },
  __wbg_crypto_805be4ce92f1e370: function __wbg_crypto_805be4ce92f1e370() {
    return Y;
  },
  __wbg_done_769e5ede4b31c67b: function __wbg_done_769e5ede4b31c67b() {
    return Z;
  },
  __wbg_entries_3265d4158b33e5dc: function __wbg_entries_3265d4158b33e5dc() {
    return ee;
  },
  __wbg_getRandomValues_f6a868620c8bab49: function __wbg_getRandomValues_f6a868620c8bab49() {
    return te;
  },
  __wbg_getTime_46267b1c24877e30: function __wbg_getTime_46267b1c24877e30() {
    return ne;
  },
  __wbg_get_67b2ba62fc30de12: function __wbg_get_67b2ba62fc30de12() {
    return re;
  },
  __wbg_get_b9b93047fe3cf45b: function __wbg_get_b9b93047fe3cf45b() {
    return oe;
  },
  __wbg_get_ece95cf6585650d9: function __wbg_get_ece95cf6585650d9() {
    return _e;
  },
  __wbg_getwithrefkey_1dc361bd10053bfe: function __wbg_getwithrefkey_1dc361bd10053bfe() {
    return ce;
  },
  __wbg_has_a5ea9117f258a0ec: function __wbg_has_a5ea9117f258a0ec() {
    return ie;
  },
  __wbg_instanceof_ArrayBuffer_e14585432e3737fc: function __wbg_instanceof_ArrayBuffer_e14585432e3737fc() {
    return ue;
  },
  __wbg_instanceof_Map_f3469ce2244d2430: function __wbg_instanceof_Map_f3469ce2244d2430() {
    return se;
  },
  __wbg_instanceof_Promise_935168b8f4b49db3: function __wbg_instanceof_Promise_935168b8f4b49db3() {
    return fe;
  },
  __wbg_instanceof_Uint8Array_17156bcf118086a9: function __wbg_instanceof_Uint8Array_17156bcf118086a9() {
    return ae;
  },
  __wbg_isArray_a1eab7e0d067391b: function __wbg_isArray_a1eab7e0d067391b() {
    return be;
  },
  __wbg_isSafeInteger_343e2beeeece1bb0: function __wbg_isSafeInteger_343e2beeeece1bb0() {
    return le;
  },
  __wbg_iterator_9a24c88df860dc65: function __wbg_iterator_9a24c88df860dc65() {
    return ge;
  },
  __wbg_keys_5c77a08ddc2fb8a6: function __wbg_keys_5c77a08ddc2fb8a6() {
    return de;
  },
  __wbg_length_a446193dc22c12f8: function __wbg_length_a446193dc22c12f8() {
    return we;
  },
  __wbg_length_e2d2a49132c1b256: function __wbg_length_e2d2a49132c1b256() {
    return pe;
  },
  __wbg_msCrypto_2ac4d17c4748234a: function __wbg_msCrypto_2ac4d17c4748234a() {
    return xe;
  },
  __wbg_new0_f788a2397c7ca929: function __wbg_new0_f788a2397c7ca929() {
    return ye;
  },
  __wbg_new_23a2665fac83c611: function __wbg_new_23a2665fac83c611() {
    return me;
  },
  __wbg_new_405e22f390576ce2: function __wbg_new_405e22f390576ce2() {
    return he;
  },
  __wbg_new_5e0be73521bc8c17: function __wbg_new_5e0be73521bc8c17() {
    return Te;
  },
  __wbg_new_78feb108b6472713: function __wbg_new_78feb108b6472713() {
    return qe;
  },
  __wbg_new_a12002a7f91c75be: function __wbg_new_a12002a7f91c75be() {
    return Se;
  },
  __wbg_newnoargs_105ed471475aaf50: function __wbg_newnoargs_105ed471475aaf50() {
    return Ae;
  },
  __wbg_newwithbyteoffsetandlength_d97e637ebe145a9a: function __wbg_newwithbyteoffsetandlength_d97e637ebe145a9a() {
    return Ie;
  },
  __wbg_newwithlength_a381634e90c276d4: function __wbg_newwithlength_a381634e90c276d4() {
    return Ee;
  },
  __wbg_next_25feadfc0913fea9: function __wbg_next_25feadfc0913fea9() {
    return Oe;
  },
  __wbg_next_6574e1a8a62d1055: function __wbg_next_6574e1a8a62d1055() {
    return Fe;
  },
  __wbg_node_ecc8306b9857f33d: function __wbg_node_ecc8306b9857f33d() {
    return Me;
  },
  __wbg_now_7fd00a794a07d388: function __wbg_now_7fd00a794a07d388() {
    return je;
  },
  __wbg_now_807e54c39636c349: function __wbg_now_807e54c39636c349() {
    return ke;
  },
  __wbg_now_b3f7572f6ef3d3a9: function __wbg_now_b3f7572f6ef3d3a9() {
    return De;
  },
  __wbg_process_5cff2739921be718: function __wbg_process_5cff2739921be718() {
    return Re;
  },
  __wbg_push_737cfc8c1432c2c6: function __wbg_push_737cfc8c1432c2c6() {
    return Be;
  },
  __wbg_queueMicrotask_5a8a9131f3f0b37b: function __wbg_queueMicrotask_5a8a9131f3f0b37b() {
    return Ue;
  },
  __wbg_queueMicrotask_6d79674585219521: function __wbg_queueMicrotask_6d79674585219521() {
    return Le;
  },
  __wbg_randomFillSync_d3c85af7e31cf1f8: function __wbg_randomFillSync_d3c85af7e31cf1f8() {
    return ve;
  },
  __wbg_require_0c566c6f2eef6c79: function __wbg_require_0c566c6f2eef6c79() {
    return Ne;
  },
  __wbg_resolve_4851785c9c5f573d: function __wbg_resolve_4851785c9c5f573d() {
    return $e;
  },
  __wbg_setTimeout_5d6a1d4fc51ea450: function __wbg_setTimeout_5d6a1d4fc51ea450() {
    return Ce;
  },
  __wbg_set_37837023f3d740e8: function __wbg_set_37837023f3d740e8() {
    return Ve;
  },
  __wbg_set_3f1d0b984ed272ed: function __wbg_set_3f1d0b984ed272ed() {
    return ze;
  },
  __wbg_set_65595bdd868b3009: function __wbg_set_65595bdd868b3009() {
    return We;
  },
  __wbg_set_8fc6bf8a5b1071d1: function __wbg_set_8fc6bf8a5b1071d1() {
    return Pe;
  },
  __wbg_set_bb8cecf6a62b9f46: function __wbg_set_bb8cecf6a62b9f46() {
    return Ge;
  },
  __wbg_set_wasm: function __wbg_set_wasm() {
    return v;
  },
  __wbg_static_accessor_GLOBAL_88a902d13a557d07: function __wbg_static_accessor_GLOBAL_88a902d13a557d07() {
    return Qe;
  },
  __wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0: function __wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0() {
    return He;
  },
  __wbg_static_accessor_SELF_37c5d418e4bf5819: function __wbg_static_accessor_SELF_37c5d418e4bf5819() {
    return Je;
  },
  __wbg_static_accessor_WINDOW_5de37043a91a9c40: function __wbg_static_accessor_WINDOW_5de37043a91a9c40() {
    return Ke;
  },
  __wbg_subarray_aa9065fa9dc5df96: function __wbg_subarray_aa9065fa9dc5df96() {
    return Xe;
  },
  __wbg_then_44b73946d2fb3e7d: function __wbg_then_44b73946d2fb3e7d() {
    return Ye;
  },
  __wbg_then_48b406749878a531: function __wbg_then_48b406749878a531() {
    return Ze;
  },
  __wbg_valueOf_7392193dd78c6b97: function __wbg_valueOf_7392193dd78c6b97() {
    return et;
  },
  __wbg_value_cd1ffa7b1ab794f1: function __wbg_value_cd1ffa7b1ab794f1() {
    return tt;
  },
  __wbg_versions_a8e5a362e1f16442: function __wbg_versions_a8e5a362e1f16442() {
    return nt;
  },
  __wbindgen_as_number: function __wbindgen_as_number() {
    return rt;
  },
  __wbindgen_bigint_from_i64: function __wbindgen_bigint_from_i64() {
    return ot;
  },
  __wbindgen_bigint_from_u64: function __wbindgen_bigint_from_u64() {
    return _t;
  },
  __wbindgen_bigint_get_as_i64: function __wbindgen_bigint_get_as_i64() {
    return ct;
  },
  __wbindgen_boolean_get: function __wbindgen_boolean_get() {
    return it;
  },
  __wbindgen_cb_drop: function __wbindgen_cb_drop() {
    return ut;
  },
  __wbindgen_closure_wrapper7649: function __wbindgen_closure_wrapper7649() {
    return st;
  },
  __wbindgen_debug_string: function __wbindgen_debug_string() {
    return ft;
  },
  __wbindgen_error_new: function __wbindgen_error_new() {
    return at;
  },
  __wbindgen_in: function __wbindgen_in() {
    return bt;
  },
  __wbindgen_init_externref_table: function __wbindgen_init_externref_table() {
    return lt;
  },
  __wbindgen_is_bigint: function __wbindgen_is_bigint() {
    return gt;
  },
  __wbindgen_is_function: function __wbindgen_is_function() {
    return dt;
  },
  __wbindgen_is_object: function __wbindgen_is_object() {
    return wt;
  },
  __wbindgen_is_string: function __wbindgen_is_string() {
    return pt;
  },
  __wbindgen_is_undefined: function __wbindgen_is_undefined() {
    return xt;
  },
  __wbindgen_jsval_eq: function __wbindgen_jsval_eq() {
    return yt;
  },
  __wbindgen_jsval_loose_eq: function __wbindgen_jsval_loose_eq() {
    return mt;
  },
  __wbindgen_memory: function __wbindgen_memory() {
    return ht;
  },
  __wbindgen_number_get: function __wbindgen_number_get() {
    return Tt;
  },
  __wbindgen_number_new: function __wbindgen_number_new() {
    return qt;
  },
  __wbindgen_string_get: function __wbindgen_string_get() {
    return St;
  },
  __wbindgen_string_new: function __wbindgen_string_new() {
    return At;
  },
  __wbindgen_throw: function __wbindgen_throw() {
    return It;
  },
  debug_panic: function debug_panic() {
    return W;
  },
  getBuildTimeInfo: function getBuildTimeInfo() {
    return z;
  }
});
module.exports = L(Et);
var y = function y() {};
y.prototype = y;
var r;
function v(e) {
  r = e;
}
var s = 0,
  m = null;
function h() {
  return (m === null || m.byteLength === 0) && (m = new Uint8Array(r.memory.buffer)), m;
}
var N = (typeof TextEncoder === "undefined" ? "undefined" : _typeof(TextEncoder)) > "u" ? (0, module.require)("util").TextEncoder : TextEncoder;
var T = new N("utf-8");
var $ = typeof T.encodeInto == "function" ? function (e, t) {
  return T.encodeInto(e, t);
} : function (e, t) {
  var n = T.encode(e);
  return t.set(n), {
    read: e.length,
    written: n.length
  };
};
function f(e, t, n) {
  if (n === void 0) {
    var u = T.encode(e),
      a = t(u.length, 1) >>> 0;
    return h().subarray(a, a + u.length).set(u), s = u.length, a;
  }
  var o = e.length,
    _ = t(o, 1) >>> 0;
  var i = h();
  var c = 0;
  for (; c < o; c++) {
    var _u = e.charCodeAt(c);
    if (_u > 127) break;
    i[_ + c] = _u;
  }
  if (c !== o) {
    c !== 0 && (e = e.slice(c)), _ = n(_, o, o = c + e.length * 3, 1) >>> 0;
    var _u2 = h().subarray(_ + c, _ + o),
      _a = $(e, _u2);
    c += _a.written, _ = n(_, o, c, 1) >>> 0;
  }
  return s = c, _;
}
var w = null;
function g() {
  return (w === null || w.buffer.detached === !0 || w.buffer.detached === void 0 && w.buffer !== r.memory.buffer) && (w = new DataView(r.memory.buffer)), w;
}
function p(e) {
  var t = r.__externref_table_alloc();
  return r.__wbindgen_export_4.set(t, e), t;
}
function b(e, t) {
  try {
    return e.apply(this, t);
  } catch (n) {
    var o = p(n);
    r.__wbindgen_exn_store(o);
  }
}
var C = (typeof TextDecoder === "undefined" ? "undefined" : _typeof(TextDecoder)) > "u" ? (0, module.require)("util").TextDecoder : TextDecoder;
var I = new C("utf-8", {
  ignoreBOM: !0,
  fatal: !0
});
I.decode();
function q(e, t) {
  return e = e >>> 0, I.decode(h().subarray(e, e + t));
}
function l(e) {
  return e == null;
}
var E = (typeof FinalizationRegistry === "undefined" ? "undefined" : _typeof(FinalizationRegistry)) > "u" ? {
  register: function register() {},
  unregister: function unregister() {}
} : new FinalizationRegistry(function (e) {
  r.__wbindgen_export_5.get(e.dtor)(e.a, e.b);
});
function V(e, t, n, o) {
  var _ = {
      a: e,
      b: t,
      cnt: 1,
      dtor: n
    },
    i = function i() {
      _.cnt++;
      var u = _.a;
      _.a = 0;
      try {
        for (var _len = arguments.length, c = new Array(_len), _key = 0; _key < _len; _key++) {
          c[_key] = arguments[_key];
        }
        return o.apply(void 0, [u, _.b].concat(c));
      } finally {
        --_.cnt === 0 ? (r.__wbindgen_export_5.get(_.dtor)(u, _.b), E.unregister(_)) : _.a = u;
      }
    };
  return i.original = _, E.register(i, _, _), i;
}
function A(e) {
  var t = _typeof(e);
  if (t == "number" || t == "boolean" || e == null) return "".concat(e);
  if (t == "string") return "\"".concat(e, "\"");
  if (t == "symbol") {
    var _ = e.description;
    return _ == null ? "Symbol" : "Symbol(".concat(_, ")");
  }
  if (t == "function") {
    var _2 = e.name;
    return typeof _2 == "string" && _2.length > 0 ? "Function(".concat(_2, ")") : "Function";
  }
  if (Array.isArray(e)) {
    var _3 = e.length;
    var i = "[";
    _3 > 0 && (i += A(e[0]));
    for (var c = 1; c < _3; c++) i += ", " + A(e[c]);
    return i += "]", i;
  }
  var n = /\[object ([^\]]+)\]/.exec(toString.call(e));
  var o;
  if (n && n.length > 1) o = n[1];else return toString.call(e);
  if (o == "Object") try {
    return "Object(" + JSON.stringify(e) + ")";
  } catch (_unused) {
    return "Object";
  }
  return e instanceof Error ? "".concat(e.name, ": ").concat(e.message, "\n").concat(e.stack) : o;
}
function O(e) {
  var t = r.__wbindgen_export_4.get(e);
  return r.__externref_table_dealloc(e), t;
}
function z() {
  return r.getBuildTimeInfo();
}
function W(e) {
  var t = l(e) ? 0 : f(e, r.__wbindgen_malloc, r.__wbindgen_realloc),
    n = s;
  var o = r.debug_panic(t, n);
  if (o[1]) throw O(o[0]);
}
function P(e, t, n) {
  r.closure587_externref_shim(e, t, n);
}
function G(e, t, n, o) {
  r.closure131_externref_shim(e, t, n, o);
}
var F = (typeof FinalizationRegistry === "undefined" ? "undefined" : _typeof(FinalizationRegistry)) > "u" ? {
  register: function register() {},
  unregister: function unregister() {}
} : new FinalizationRegistry(function (e) {
  return r.__wbg_queryengine_free(e >>> 0, 1);
});
var Q = /*#__PURE__*/function () {
  function Q(t, n, o) {
    _classCallCheck(this, Q);
    var _ = r.queryengine_new(t, n, o);
    if (_[2]) throw O(_[1]);
    return this.__wbg_ptr = _[0] >>> 0, F.register(this, this.__wbg_ptr, this), this;
  }
  return _createClass(Q, [{
    key: "__destroy_into_raw",
    value: function __destroy_into_raw() {
      var t = this.__wbg_ptr;
      return this.__wbg_ptr = 0, F.unregister(this), t;
    }
  }, {
    key: "free",
    value: function free() {
      var t = this.__destroy_into_raw();
      r.__wbg_queryengine_free(t, 0);
    }
  }, {
    key: "disconnect",
    value: function disconnect(t, n) {
      var o = f(t, r.__wbindgen_malloc, r.__wbindgen_realloc),
        _ = s,
        i = f(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
        c = s;
      return r.queryengine_disconnect(this.__wbg_ptr, o, _, i, c);
    }
  }, {
    key: "startTransaction",
    value: function startTransaction(t, n, o) {
      var _ = f(t, r.__wbindgen_malloc, r.__wbindgen_realloc),
        i = s,
        c = f(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
        u = s,
        a = f(o, r.__wbindgen_malloc, r.__wbindgen_realloc),
        d = s;
      return r.queryengine_startTransaction(this.__wbg_ptr, _, i, c, u, a, d);
    }
  }, {
    key: "commitTransaction",
    value: function commitTransaction(t, n, o) {
      var _ = f(t, r.__wbindgen_malloc, r.__wbindgen_realloc),
        i = s,
        c = f(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
        u = s,
        a = f(o, r.__wbindgen_malloc, r.__wbindgen_realloc),
        d = s;
      return r.queryengine_commitTransaction(this.__wbg_ptr, _, i, c, u, a, d);
    }
  }, {
    key: "rollbackTransaction",
    value: function rollbackTransaction(t, n, o) {
      var _ = f(t, r.__wbindgen_malloc, r.__wbindgen_realloc),
        i = s,
        c = f(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
        u = s,
        a = f(o, r.__wbindgen_malloc, r.__wbindgen_realloc),
        d = s;
      return r.queryengine_rollbackTransaction(this.__wbg_ptr, _, i, c, u, a, d);
    }
  }, {
    key: "query",
    value: function query(t, n, o, _) {
      var i = f(t, r.__wbindgen_malloc, r.__wbindgen_realloc),
        c = s,
        u = f(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
        a = s;
      var d = l(o) ? 0 : f(o, r.__wbindgen_malloc, r.__wbindgen_realloc),
        x = s;
      var M = f(_, r.__wbindgen_malloc, r.__wbindgen_realloc),
        j = s;
      return r.queryengine_query(this.__wbg_ptr, i, c, u, a, d, x, M, j);
    }
  }, {
    key: "trace",
    value: function trace(t) {
      var n = f(t, r.__wbindgen_malloc, r.__wbindgen_realloc),
        o = s;
      return r.queryengine_trace(this.__wbg_ptr, n, o);
    }
  }, {
    key: "connect",
    value: function connect(t, n) {
      var o = f(t, r.__wbindgen_malloc, r.__wbindgen_realloc),
        _ = s,
        i = f(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
        c = s;
      return r.queryengine_connect(this.__wbg_ptr, o, _, i, c);
    }
  }, {
    key: "metrics",
    value: function metrics(t) {
      var n = f(t, r.__wbindgen_malloc, r.__wbindgen_realloc),
        o = s;
      return r.queryengine_metrics(this.__wbg_ptr, n, o);
    }
  }]);
}();
function H(e, t) {
  var n = String(t),
    o = f(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
    _ = s;
  g().setInt32(e + 4 * 1, _, !0), g().setInt32(e + 4 * 0, o, !0);
}
function J(e) {
  return e.buffer;
}
function K() {
  return b(function (e, t) {
    return e.call(t);
  }, arguments);
}
function X() {
  return b(function (e, t, n) {
    return e.call(t, n);
  }, arguments);
}
function Y(e) {
  return e.crypto;
}
function Z(e) {
  return e.done;
}
function ee(e) {
  return Object.entries(e);
}
function te() {
  return b(function (e, t) {
    e.getRandomValues(t);
  }, arguments);
}
function ne(e) {
  return e.getTime();
}
function re() {
  return b(function (e, t) {
    return Reflect.get(e, t);
  }, arguments);
}
function oe(e, t) {
  return e[t >>> 0];
}
function _e() {
  return b(function (e, t) {
    return e[t];
  }, arguments);
}
function ce(e, t) {
  return e[t];
}
function ie() {
  return b(function (e, t) {
    return Reflect.has(e, t);
  }, arguments);
}
function ue(e) {
  var t;
  try {
    t = e instanceof ArrayBuffer;
  } catch (_unused2) {
    t = !1;
  }
  return t;
}
function se(e) {
  var t;
  try {
    t = e instanceof Map;
  } catch (_unused3) {
    t = !1;
  }
  return t;
}
function fe(e) {
  var t;
  try {
    t = e instanceof Promise;
  } catch (_unused4) {
    t = !1;
  }
  return t;
}
function ae(e) {
  var t;
  try {
    t = e instanceof Uint8Array;
  } catch (_unused5) {
    t = !1;
  }
  return t;
}
function be(e) {
  return Array.isArray(e);
}
function le(e) {
  return Number.isSafeInteger(e);
}
function ge() {
  return Symbol.iterator;
}
function de(e) {
  return Object.keys(e);
}
function we(e) {
  return e.length;
}
function pe(e) {
  return e.length;
}
function xe(e) {
  return e.msCrypto;
}
function ye() {
  return new Date();
}
function me(e, t) {
  try {
    var n = {
        a: e,
        b: t
      },
      o = function o(i, c) {
        var u = n.a;
        n.a = 0;
        try {
          return G(u, n.b, i, c);
        } finally {
          n.a = u;
        }
      };
    return new Promise(o);
  } finally {
    n.a = n.b = 0;
  }
}
function he() {
  return new Object();
}
function Te() {
  return new Map();
}
function qe() {
  return new Array();
}
function Se(e) {
  return new Uint8Array(e);
}
function Ae(e, t) {
  return new y(q(e, t));
}
function Ie(e, t, n) {
  return new Uint8Array(e, t >>> 0, n >>> 0);
}
function Ee(e) {
  return new Uint8Array(e >>> 0);
}
function Oe(e) {
  return e.next;
}
function Fe() {
  return b(function (e) {
    return e.next();
  }, arguments);
}
function Me(e) {
  return e.node;
}
function je(e) {
  return e.now();
}
function ke() {
  return Date.now();
}
function De() {
  return b(function () {
    return Date.now();
  }, arguments);
}
function Re(e) {
  return e.process;
}
function Be(e, t) {
  return e.push(t);
}
function Ue(e) {
  return e.queueMicrotask;
}
function Le(e) {
  queueMicrotask(e);
}
function ve() {
  return b(function (e, t) {
    e.randomFillSync(t);
  }, arguments);
}
function Ne() {
  return b(function () {
    return module.require;
  }, arguments);
}
function $e(e) {
  return Promise.resolve(e);
}
function Ce(e, t) {
  return setTimeout(e, t >>> 0);
}
function Ve(e, t, n) {
  e[t >>> 0] = n;
}
function ze(e, t, n) {
  e[t] = n;
}
function We(e, t, n) {
  e.set(t, n >>> 0);
}
function Pe(e, t, n) {
  return e.set(t, n);
}
function Ge() {
  return b(function (e, t, n) {
    return Reflect.set(e, t, n);
  }, arguments);
}
function Qe() {
  var e = (typeof global === "undefined" ? "undefined" : _typeof(global)) > "u" ? null : global;
  return l(e) ? 0 : p(e);
}
function He() {
  var e = (typeof globalThis === "undefined" ? "undefined" : _typeof(globalThis)) > "u" ? null : globalThis;
  return l(e) ? 0 : p(e);
}
function Je() {
  var e = (typeof self === "undefined" ? "undefined" : _typeof(self)) > "u" ? null : self;
  return l(e) ? 0 : p(e);
}
function Ke() {
  var e = (typeof window === "undefined" ? "undefined" : _typeof(window)) > "u" ? null : window;
  return l(e) ? 0 : p(e);
}
function Xe(e, t, n) {
  return e.subarray(t >>> 0, n >>> 0);
}
function Ye(e, t) {
  return e.then(t);
}
function Ze(e, t, n) {
  return e.then(t, n);
}
function et(e) {
  return e.valueOf();
}
function tt(e) {
  return e.value;
}
function nt(e) {
  return e.versions;
}
function rt(e) {
  return +e;
}
function ot(e) {
  return e;
}
function _t(e) {
  return BigInt.asUintN(64, e);
}
function ct(e, t) {
  var n = t,
    o = typeof n == "bigint" ? n : void 0;
  g().setBigInt64(e + 8 * 1, l(o) ? BigInt(0) : o, !0), g().setInt32(e + 4 * 0, !l(o), !0);
}
function it(e) {
  var t = e;
  return typeof t == "boolean" ? t ? 1 : 0 : 2;
}
function ut(e) {
  var t = e.original;
  return t.cnt-- == 1 ? (t.a = 0, !0) : !1;
}
function st(e, t, n) {
  return V(e, t, 588, P);
}
function ft(e, t) {
  var n = A(t),
    o = f(n, r.__wbindgen_malloc, r.__wbindgen_realloc),
    _ = s;
  g().setInt32(e + 4 * 1, _, !0), g().setInt32(e + 4 * 0, o, !0);
}
function at(e, t) {
  return new Error(q(e, t));
}
function bt(e, t) {
  return e in t;
}
function lt() {
  var e = r.__wbindgen_export_4,
    t = e.grow(4);
  e.set(0, void 0), e.set(t + 0, void 0), e.set(t + 1, null), e.set(t + 2, !0), e.set(t + 3, !1);
}
function gt(e) {
  return typeof e == "bigint";
}
function dt(e) {
  return typeof e == "function";
}
function wt(e) {
  var t = e;
  return _typeof(t) == "object" && t !== null;
}
function pt(e) {
  return typeof e == "string";
}
function xt(e) {
  return e === void 0;
}
function yt(e, t) {
  return e === t;
}
function mt(e, t) {
  return e == t;
}
function ht() {
  return r.memory;
}
function Tt(e, t) {
  var n = t,
    o = typeof n == "number" ? n : void 0;
  g().setFloat64(e + 8 * 1, l(o) ? 0 : o, !0), g().setInt32(e + 4 * 0, !l(o), !0);
}
function qt(e) {
  return e;
}
function St(e, t) {
  var n = t,
    o = typeof n == "string" ? n : void 0;
  var _ = l(o) ? 0 : f(o, r.__wbindgen_malloc, r.__wbindgen_realloc),
    i = s;
  g().setInt32(e + 4 * 1, i, !0), g().setInt32(e + 4 * 0, _, !0);
}
function At(e, t) {
  return q(e, t);
}
function It(e, t) {
  throw new Error(q(e, t));
}
0 && (module.exports = {
  QueryEngine: QueryEngine,
  __wbg_String_8f0eb39a4a4c2f66: __wbg_String_8f0eb39a4a4c2f66,
  __wbg_buffer_609cc3eee51ed158: __wbg_buffer_609cc3eee51ed158,
  __wbg_call_672a4d21634d4a24: __wbg_call_672a4d21634d4a24,
  __wbg_call_7cccdd69e0791ae2: __wbg_call_7cccdd69e0791ae2,
  __wbg_crypto_805be4ce92f1e370: __wbg_crypto_805be4ce92f1e370,
  __wbg_done_769e5ede4b31c67b: __wbg_done_769e5ede4b31c67b,
  __wbg_entries_3265d4158b33e5dc: __wbg_entries_3265d4158b33e5dc,
  __wbg_getRandomValues_f6a868620c8bab49: __wbg_getRandomValues_f6a868620c8bab49,
  __wbg_getTime_46267b1c24877e30: __wbg_getTime_46267b1c24877e30,
  __wbg_get_67b2ba62fc30de12: __wbg_get_67b2ba62fc30de12,
  __wbg_get_b9b93047fe3cf45b: __wbg_get_b9b93047fe3cf45b,
  __wbg_get_ece95cf6585650d9: __wbg_get_ece95cf6585650d9,
  __wbg_getwithrefkey_1dc361bd10053bfe: __wbg_getwithrefkey_1dc361bd10053bfe,
  __wbg_has_a5ea9117f258a0ec: __wbg_has_a5ea9117f258a0ec,
  __wbg_instanceof_ArrayBuffer_e14585432e3737fc: __wbg_instanceof_ArrayBuffer_e14585432e3737fc,
  __wbg_instanceof_Map_f3469ce2244d2430: __wbg_instanceof_Map_f3469ce2244d2430,
  __wbg_instanceof_Promise_935168b8f4b49db3: __wbg_instanceof_Promise_935168b8f4b49db3,
  __wbg_instanceof_Uint8Array_17156bcf118086a9: __wbg_instanceof_Uint8Array_17156bcf118086a9,
  __wbg_isArray_a1eab7e0d067391b: __wbg_isArray_a1eab7e0d067391b,
  __wbg_isSafeInteger_343e2beeeece1bb0: __wbg_isSafeInteger_343e2beeeece1bb0,
  __wbg_iterator_9a24c88df860dc65: __wbg_iterator_9a24c88df860dc65,
  __wbg_keys_5c77a08ddc2fb8a6: __wbg_keys_5c77a08ddc2fb8a6,
  __wbg_length_a446193dc22c12f8: __wbg_length_a446193dc22c12f8,
  __wbg_length_e2d2a49132c1b256: __wbg_length_e2d2a49132c1b256,
  __wbg_msCrypto_2ac4d17c4748234a: __wbg_msCrypto_2ac4d17c4748234a,
  __wbg_new0_f788a2397c7ca929: __wbg_new0_f788a2397c7ca929,
  __wbg_new_23a2665fac83c611: __wbg_new_23a2665fac83c611,
  __wbg_new_405e22f390576ce2: __wbg_new_405e22f390576ce2,
  __wbg_new_5e0be73521bc8c17: __wbg_new_5e0be73521bc8c17,
  __wbg_new_78feb108b6472713: __wbg_new_78feb108b6472713,
  __wbg_new_a12002a7f91c75be: __wbg_new_a12002a7f91c75be,
  __wbg_newnoargs_105ed471475aaf50: __wbg_newnoargs_105ed471475aaf50,
  __wbg_newwithbyteoffsetandlength_d97e637ebe145a9a: __wbg_newwithbyteoffsetandlength_d97e637ebe145a9a,
  __wbg_newwithlength_a381634e90c276d4: __wbg_newwithlength_a381634e90c276d4,
  __wbg_next_25feadfc0913fea9: __wbg_next_25feadfc0913fea9,
  __wbg_next_6574e1a8a62d1055: __wbg_next_6574e1a8a62d1055,
  __wbg_node_ecc8306b9857f33d: __wbg_node_ecc8306b9857f33d,
  __wbg_now_7fd00a794a07d388: __wbg_now_7fd00a794a07d388,
  __wbg_now_807e54c39636c349: __wbg_now_807e54c39636c349,
  __wbg_now_b3f7572f6ef3d3a9: __wbg_now_b3f7572f6ef3d3a9,
  __wbg_process_5cff2739921be718: __wbg_process_5cff2739921be718,
  __wbg_push_737cfc8c1432c2c6: __wbg_push_737cfc8c1432c2c6,
  __wbg_queueMicrotask_5a8a9131f3f0b37b: __wbg_queueMicrotask_5a8a9131f3f0b37b,
  __wbg_queueMicrotask_6d79674585219521: __wbg_queueMicrotask_6d79674585219521,
  __wbg_randomFillSync_d3c85af7e31cf1f8: __wbg_randomFillSync_d3c85af7e31cf1f8,
  __wbg_require_0c566c6f2eef6c79: __wbg_require_0c566c6f2eef6c79,
  __wbg_resolve_4851785c9c5f573d: __wbg_resolve_4851785c9c5f573d,
  __wbg_setTimeout_5d6a1d4fc51ea450: __wbg_setTimeout_5d6a1d4fc51ea450,
  __wbg_set_37837023f3d740e8: __wbg_set_37837023f3d740e8,
  __wbg_set_3f1d0b984ed272ed: __wbg_set_3f1d0b984ed272ed,
  __wbg_set_65595bdd868b3009: __wbg_set_65595bdd868b3009,
  __wbg_set_8fc6bf8a5b1071d1: __wbg_set_8fc6bf8a5b1071d1,
  __wbg_set_bb8cecf6a62b9f46: __wbg_set_bb8cecf6a62b9f46,
  __wbg_set_wasm: __wbg_set_wasm,
  __wbg_static_accessor_GLOBAL_88a902d13a557d07: __wbg_static_accessor_GLOBAL_88a902d13a557d07,
  __wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0: __wbg_static_accessor_GLOBAL_THIS_56578be7e9f832b0,
  __wbg_static_accessor_SELF_37c5d418e4bf5819: __wbg_static_accessor_SELF_37c5d418e4bf5819,
  __wbg_static_accessor_WINDOW_5de37043a91a9c40: __wbg_static_accessor_WINDOW_5de37043a91a9c40,
  __wbg_subarray_aa9065fa9dc5df96: __wbg_subarray_aa9065fa9dc5df96,
  __wbg_then_44b73946d2fb3e7d: __wbg_then_44b73946d2fb3e7d,
  __wbg_then_48b406749878a531: __wbg_then_48b406749878a531,
  __wbg_valueOf_7392193dd78c6b97: __wbg_valueOf_7392193dd78c6b97,
  __wbg_value_cd1ffa7b1ab794f1: __wbg_value_cd1ffa7b1ab794f1,
  __wbg_versions_a8e5a362e1f16442: __wbg_versions_a8e5a362e1f16442,
  __wbindgen_as_number: __wbindgen_as_number,
  __wbindgen_bigint_from_i64: __wbindgen_bigint_from_i64,
  __wbindgen_bigint_from_u64: __wbindgen_bigint_from_u64,
  __wbindgen_bigint_get_as_i64: __wbindgen_bigint_get_as_i64,
  __wbindgen_boolean_get: __wbindgen_boolean_get,
  __wbindgen_cb_drop: __wbindgen_cb_drop,
  __wbindgen_closure_wrapper7649: __wbindgen_closure_wrapper7649,
  __wbindgen_debug_string: __wbindgen_debug_string,
  __wbindgen_error_new: __wbindgen_error_new,
  __wbindgen_in: __wbindgen_in,
  __wbindgen_init_externref_table: __wbindgen_init_externref_table,
  __wbindgen_is_bigint: __wbindgen_is_bigint,
  __wbindgen_is_function: __wbindgen_is_function,
  __wbindgen_is_object: __wbindgen_is_object,
  __wbindgen_is_string: __wbindgen_is_string,
  __wbindgen_is_undefined: __wbindgen_is_undefined,
  __wbindgen_jsval_eq: __wbindgen_jsval_eq,
  __wbindgen_jsval_loose_eq: __wbindgen_jsval_loose_eq,
  __wbindgen_memory: __wbindgen_memory,
  __wbindgen_number_get: __wbindgen_number_get,
  __wbindgen_number_new: __wbindgen_number_new,
  __wbindgen_string_get: __wbindgen_string_get,
  __wbindgen_string_new: __wbindgen_string_new,
  __wbindgen_throw: __wbindgen_throw,
  debug_panic: debug_panic,
  getBuildTimeInfo: getBuildTimeInfo
});