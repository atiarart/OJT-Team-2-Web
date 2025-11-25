"use strict";

function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _interopRequireWildcard(e, t) {
  if ("function" == typeof WeakMap) var r = new WeakMap(),
    n = new WeakMap();
  return (_interopRequireWildcard = function _interopRequireWildcard(e, t) {
    if (!t && e && e.__esModule) return e;
    var o,
      i,
      f = {
        __proto__: null,
        "default": e
      };
    if (null === e || "object" != _typeof(e) && "function" != typeof e) return f;
    if (o = t ? n : r) {
      if (o.has(e)) return o.get(e);
      o.set(e, f);
    }
    for (var _t in e) "default" !== _t && {}.hasOwnProperty.call(e, _t) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t)) && (i.get || i.set) ? o(f, _t, i) : f[_t] = e[_t]);
    return f;
  })(e, t);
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
/* !!! This is code generated by Prisma. Do not edit directly. !!!
/* eslint-disable */
// biome-ignore-all lint: generated file

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _require = require('./runtime/wasm-engine-edge.js'),
  PrismaClientKnownRequestError = _require.PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError = _require.PrismaClientUnknownRequestError,
  PrismaClientRustPanicError = _require.PrismaClientRustPanicError,
  PrismaClientInitializationError = _require.PrismaClientInitializationError,
  PrismaClientValidationError = _require.PrismaClientValidationError,
  getPrismaClient = _require.getPrismaClient,
  sqltag = _require.sqltag,
  empty = _require.empty,
  join = _require.join,
  raw = _require.raw,
  skip = _require.skip,
  Decimal = _require.Decimal,
  Debug = _require.Debug,
  objectEnumValues = _require.objectEnumValues,
  makeStrictEnum = _require.makeStrictEnum,
  Extensions = _require.Extensions,
  warnOnce = _require.warnOnce,
  defineDmmfProperty = _require.defineDmmfProperty,
  Public = _require.Public,
  getRuntime = _require.getRuntime,
  createParam = _require.createParam;
var Prisma = {};
exports.Prisma = Prisma;
exports.$Enums = {};

/**
 * Prisma Client JS version: 6.19.0
 * Query Engine version: 2ba551f319ab1df4bc874a89965d8b3641056773
 */
Prisma.prismaVersion = {
  client: "6.19.0",
  engine: "2ba551f319ab1df4bc874a89965d8b3641056773"
};
Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError;
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError;
Prisma.PrismaClientInitializationError = PrismaClientInitializationError;
Prisma.PrismaClientValidationError = PrismaClientValidationError;
Prisma.Decimal = Decimal;

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag;
Prisma.empty = empty;
Prisma.join = join;
Prisma.raw = raw;
Prisma.validator = Public.validator;

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext;
Prisma.defineExtension = Extensions.defineExtension;

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull;
Prisma.JsonNull = objectEnumValues.instances.JsonNull;
Prisma.AnyNull = objectEnumValues.instances.AnyNull;
Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
};

/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});
exports.Prisma.AdminScalarFieldEnum = {
  id: 'id',
  username: 'username',
  password: 'password',
  role: 'role',
  akses: 'akses'
};
exports.Prisma.JadwalScalarFieldEnum = {
  id: 'id',
  bidang: 'bidang',
  nama: 'nama',
  harga: 'harga',
  jmlHari: 'jmlHari',
  bulan: 'bulan',
  tanggal: 'tanggal'
};
exports.Prisma.DataPendaftarScalarFieldEnum = {
  id: 'id',
  institusi: 'institusi',
  alamat: 'alamat',
  telepon: 'telepon',
  fax: 'fax',
  email: 'email',
  namaPeserta: 'namaPeserta',
  telPeserta: 'telPeserta',
  emailPeserta: 'emailPeserta',
  pelatihan: 'pelatihan'
};
exports.Prisma.Kategori_pelatihanScalarFieldEnum = {
  id_kategori: 'id_kategori',
  nama_kategori: 'nama_kategori'
};
exports.Prisma.Data_pelatihanScalarFieldEnum = {
  id_pelatihan: 'id_pelatihan',
  nama_pelatihan: 'nama_pelatihan',
  tujuan: 'tujuan',
  persyaratan: 'persyaratan',
  materi_pembelajaran: 'materi_pembelajaran',
  instruktur: 'instruktur',
  sertifikasi: 'sertifikasi',
  metode_pembelajaran: 'metode_pembelajaran',
  biaya: 'biaya',
  fasilitas: 'fasilitas',
  contact: 'contact',
  nama_kategori: 'nama_kategori',
  id_kategori: 'id_kategori'
};
exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};
exports.Prisma.AdminOrderByRelevanceFieldEnum = {
  username: 'username',
  password: 'password',
  role: 'role'
};
exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};
exports.Prisma.JadwalOrderByRelevanceFieldEnum = {
  bidang: 'bidang',
  nama: 'nama',
  bulan: 'bulan',
  tanggal: 'tanggal'
};
exports.Prisma.DataPendaftarOrderByRelevanceFieldEnum = {
  institusi: 'institusi',
  alamat: 'alamat',
  telepon: 'telepon',
  fax: 'fax',
  email: 'email',
  namaPeserta: 'namaPeserta',
  telPeserta: 'telPeserta',
  emailPeserta: 'emailPeserta',
  pelatihan: 'pelatihan'
};
exports.Prisma.kategori_pelatihanOrderByRelevanceFieldEnum = {
  nama_kategori: 'nama_kategori'
};
exports.Prisma.data_pelatihanOrderByRelevanceFieldEnum = {
  nama_pelatihan: 'nama_pelatihan',
  tujuan: 'tujuan',
  persyaratan: 'persyaratan',
  materi_pembelajaran: 'materi_pembelajaran',
  instruktur: 'instruktur',
  sertifikasi: 'sertifikasi',
  metode_pembelajaran: 'metode_pembelajaran',
  biaya: 'biaya',
  fasilitas: 'fasilitas',
  contact: 'contact',
  nama_kategori: 'nama_kategori'
};
exports.Prisma.ModelName = {
  Admin: 'Admin',
  Jadwal: 'Jadwal',
  DataPendaftar: 'DataPendaftar',
  kategori_pelatihan: 'kategori_pelatihan',
  data_pelatihan: 'data_pelatihan'
};
/**
 * Create the Client
 */
var config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "C:\\web-ptgeo\\backend\\src\\generated",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [{
      "fromEnvVar": null,
      "value": "windows",
      "native": true
    }],
    "previewFeatures": [],
    "sourceFilePath": "C:\\web-ptgeo\\backend\\prisma\\schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null,
    "schemaEnvPath": "../../.env"
  },
  "relativePath": "../../prisma",
  "clientVersion": "6.19.0",
  "engineVersion": "2ba551f319ab1df4bc874a89965d8b3641056773",
  "datasourceNames": ["db"],
  "activeProvider": "mysql",
  "postinstall": false,
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL",
        "value": null
      }
    }
  },
  "inlineSchema": "generator client {\n  provider = \"prisma-client-js\"\n  output   = \"../src/generated\"\n}\n\ndatasource db {\n  provider = \"mysql\"\n  url      = env(\"DATABASE_URL\")\n}\n\nmodel Admin {\n  id       Int     @id @default(autoincrement())\n  username String  @unique\n  password String\n  role     String  @default(\"admin\")\n  akses    Boolean @default(false)\n}\n\nmodel Jadwal {\n  id      Int     @id @default(autoincrement())\n  bidang  String\n  nama    String\n  harga   Int\n  jmlHari Int\n  bulan   String?\n  tanggal String?\n}\n\nmodel DataPendaftar {\n  id           Int    @id @default(autoincrement())\n  institusi    String\n  alamat       String\n  telepon      String\n  fax          String\n  email        String\n  namaPeserta  String\n  telPeserta   String\n  emailPeserta String\n  pelatihan    String\n}\n\nmodel kategori_pelatihan {\n  id_kategori   Int              @id @default(autoincrement())\n  nama_kategori String\n  data          data_pelatihan[]\n}\n\nmodel data_pelatihan {\n  id_pelatihan        Int     @id @default(autoincrement())\n  nama_pelatihan      String?\n  tujuan              String\n  persyaratan         String\n  materi_pembelajaran String\n  instruktur          String\n  sertifikasi         String\n  metode_pembelajaran String\n  biaya               String\n  fasilitas           String\n  contact             String\n  nama_kategori       String\n\n  id_kategori Int\n  kategori    kategori_pelatihan @relation(fields: [id_kategori], references: [id_kategori])\n}\n",
  "inlineSchemaHash": "3bb5f7d520a7ce6f8e40b73531411c897e1b54dee9133d0b3629c25d763b7ea0",
  "copyEngine": true
};
config.dirname = '/';
config.runtimeDataModel = JSON.parse("{\"models\":{\"Admin\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"username\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"password\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"role\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"akses\",\"kind\":\"scalar\",\"type\":\"Boolean\"}],\"dbName\":null},\"Jadwal\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"bidang\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"nama\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"harga\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"jmlHari\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"bulan\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"tanggal\",\"kind\":\"scalar\",\"type\":\"String\"}],\"dbName\":null},\"DataPendaftar\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"institusi\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"alamat\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"telepon\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"fax\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"namaPeserta\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"telPeserta\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"emailPeserta\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"pelatihan\",\"kind\":\"scalar\",\"type\":\"String\"}],\"dbName\":null},\"kategori_pelatihan\":{\"fields\":[{\"name\":\"id_kategori\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"nama_kategori\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"data\",\"kind\":\"object\",\"type\":\"data_pelatihan\",\"relationName\":\"data_pelatihanTokategori_pelatihan\"}],\"dbName\":null},\"data_pelatihan\":{\"fields\":[{\"name\":\"id_pelatihan\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"nama_pelatihan\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"tujuan\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"persyaratan\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"materi_pembelajaran\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"instruktur\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"sertifikasi\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"metode_pembelajaran\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"biaya\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"fasilitas\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"contact\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"nama_kategori\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"id_kategori\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"kategori\",\"kind\":\"object\",\"type\":\"kategori_pelatihan\",\"relationName\":\"data_pelatihanTokategori_pelatihan\"}],\"dbName\":null}},\"enums\":{},\"types\":{}}");
defineDmmfProperty(exports.Prisma, config.runtimeDataModel);
config.engineWasm = {
  getRuntime: function () {
    var _getRuntime = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            return _context.a(2, require('./query_engine_bg.js'));
        }
      }, _callee);
    }));
    function getRuntime() {
      return _getRuntime.apply(this, arguments);
    }
    return getRuntime;
  }(),
  getQueryEngineWasmModule: function () {
    var _getQueryEngineWasmModule = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var loader, engine;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return Promise.resolve().then(function () {
              return _interopRequireWildcard(require('#wasm-engine-loader'));
            });
          case 1:
            loader = _context2.v["default"];
            _context2.n = 2;
            return loader;
          case 2:
            engine = _context2.v["default"];
            return _context2.a(2, engine);
        }
      }, _callee2);
    }));
    function getQueryEngineWasmModule() {
      return _getQueryEngineWasmModule.apply(this, arguments);
    }
    return getQueryEngineWasmModule;
  }()
};
config.compilerWasm = undefined;
config.injectableEdgeEnv = function () {
  return {
    parsed: {
      DATABASE_URL: typeof globalThis !== 'undefined' && globalThis['DATABASE_URL'] || typeof process !== 'undefined' && process.env && process.env.DATABASE_URL || undefined
    }
  };
};
if (typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined) {
  Debug.enable(typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined);
}
var PrismaClient = getPrismaClient(config);
exports.PrismaClient = PrismaClient;
Object.assign(exports, Prisma);