"use strict";

function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.updateDaftarPelatihan = exports.getDaftarPelatihanById = exports.getDaftarPelatihan = exports.deleteDaftarPelatihan = exports.createDaftarPelatihan = void 0;
var _client = require("@prisma/client");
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
    for (var _t8 in e) "default" !== _t8 && {}.hasOwnProperty.call(e, _t8) && ((i = (o = Object.defineProperty) && Object.getOwnPropertyDescriptor(e, _t8)) && (i.get || i.set) ? o(f, _t8, i) : f[_t8] = e[_t8]);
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
var prisma = new _client.PrismaClient();
var getDaftarPelatihan = exports.getDaftarPelatihan = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var response, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          _context.n = 1;
          return prisma.data_pelatihan.findMany({
            include: {
              kategori: true
            }
          });
        case 1:
          response = _context.v;
          res.status(200).json(response);
          _context.n = 3;
          break;
        case 2:
          _context.p = 2;
          _t = _context.v;
          res.status(500).json({
            msg: _t.message
          });
        case 3:
          return _context.a(2);
      }
    }, _callee, null, [[0, 2]]);
  }));
  return function getDaftarPelatihan(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
var getDaftarPelatihanById = exports.getDaftarPelatihanById = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var response, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          _context2.n = 1;
          return prisma.data_pelatihan.findUnique({
            where: {
              id_pelatihan: parseInt(req.params.id)
            },
            include: {
              kategori: true
            }
          });
        case 1:
          response = _context2.v;
          res.status(200).json(response);
          _context2.n = 3;
          break;
        case 2:
          _context2.p = 2;
          _t2 = _context2.v;
          res.status(404).json({
            msg: _t2.message
          });
        case 3:
          return _context2.a(2);
      }
    }, _callee2, null, [[0, 2]]);
  }));
  return function getDaftarPelatihanById(_x3, _x4) {
    return _ref2.apply(this, arguments);
  };
}();
var createDaftarPelatihan = exports.createDaftarPelatihan = /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(req, res) {
    var _req$body, id_kategori, nama_pelatihan, tujuan, persyaratan, materi_pembelajaran, instruktur, sertifikasi, metode_pembelajaran, biaya, fasilitas, contact, file_url, DataPendaftar, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          console.log("BACKEND MENERIMA:", req.body);
          _req$body = req.body, id_kategori = _req$body.id_kategori, nama_pelatihan = _req$body.nama_pelatihan, tujuan = _req$body.tujuan, persyaratan = _req$body.persyaratan, materi_pembelajaran = _req$body.materi_pembelajaran, instruktur = _req$body.instruktur, sertifikasi = _req$body.sertifikasi, metode_pembelajaran = _req$body.metode_pembelajaran, biaya = _req$body.biaya, fasilitas = _req$body.fasilitas, contact = _req$body.contact;
          file_url = req.file ? req.file.filename : null; // ← Tambahan
          _context3.p = 1;
          _context3.n = 2;
          return prisma.data_pelatihan.create({
            data: {
              id_kategori: parseInt(id_kategori),
              nama_pelatihan: nama_pelatihan,
              tujuan: tujuan,
              persyaratan: persyaratan,
              materi_pembelajaran: materi_pembelajaran,
              instruktur: instruktur,
              sertifikasi: sertifikasi,
              metode_pembelajaran: metode_pembelajaran,
              biaya: biaya,
              fasilitas: fasilitas,
              contact: contact,
              file_url: file_url
            }
          });
        case 2:
          DataPendaftar = _context3.v;
          res.status(201).json({
            msg: "Daftar Pelatihan berhasil ditambahkan!",
            data: DataPendaftar
          });
          _context3.n = 4;
          break;
        case 3:
          _context3.p = 3;
          _t3 = _context3.v;
          console.error(_t3);
          res.status(400).json({
            msg: _t3.message
          });
        case 4:
          return _context3.a(2);
      }
    }, _callee3, null, [[1, 3]]);
  }));
  return function createDaftarPelatihan(_x5, _x6) {
    return _ref3.apply(this, arguments);
  };
}();
var updateDaftarPelatihan = exports.updateDaftarPelatihan = /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(req, res) {
    var id, old, file_url, fs, _req$body2, id_kategori, nama_pelatihan, tujuan, persyaratan, materi_pembelajaran, instruktur, sertifikasi, metode_pembelajaran, biaya, fasilitas, contact, DaftarPelatihan, _t4, _t5;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          id = req.params.id;
          _context4.n = 1;
          return prisma.data_pelatihan.findUnique({
            where: {
              id_pelatihan: parseInt(id)
            }
          });
        case 1:
          old = _context4.v;
          if (old) {
            _context4.n = 2;
            break;
          }
          return _context4.a(2, res.status(404).json({
            msg: "Data tidak ditemukan!"
          }));
        case 2:
          file_url = old.file_url; // jika ada file baru → hapus lama
          if (!req.file) {
            _context4.n = 8;
            break;
          }
          _context4.n = 3;
          return Promise.resolve().then(function () {
            return _interopRequireWildcard(require("fs"));
          });
        case 3:
          fs = _context4.v;
          if (!old.file_url) {
            _context4.n = 7;
            break;
          }
          _context4.p = 4;
          _context4.n = 5;
          return fs.promises.unlink("uploads/".concat(old.file_url));
        case 5:
          _context4.n = 7;
          break;
        case 6:
          _context4.p = 6;
          _t4 = _context4.v;
          console.warn("File lama tidak ditemukan, skip");
        case 7:
          file_url = req.file.filename;
        case 8:
          _req$body2 = req.body, id_kategori = _req$body2.id_kategori, nama_pelatihan = _req$body2.nama_pelatihan, tujuan = _req$body2.tujuan, persyaratan = _req$body2.persyaratan, materi_pembelajaran = _req$body2.materi_pembelajaran, instruktur = _req$body2.instruktur, sertifikasi = _req$body2.sertifikasi, metode_pembelajaran = _req$body2.metode_pembelajaran, biaya = _req$body2.biaya, fasilitas = _req$body2.fasilitas, contact = _req$body2.contact;
          _context4.p = 9;
          _context4.n = 10;
          return prisma.data_pelatihan.update({
            where: {
              id_pelatihan: parseInt(id)
            },
            data: {
              id_kategori: parseInt(id_kategori),
              nama_pelatihan: nama_pelatihan,
              tujuan: tujuan,
              persyaratan: persyaratan,
              materi_pembelajaran: materi_pembelajaran,
              instruktur: instruktur,
              sertifikasi: sertifikasi,
              metode_pembelajaran: metode_pembelajaran,
              biaya: biaya,
              fasilitas: fasilitas,
              contact: contact,
              file_url: file_url
            }
          });
        case 10:
          DaftarPelatihan = _context4.v;
          res.status(200).json({
            msg: "Daftar Pelatihan berhasil diperbaharui!",
            data: DaftarPelatihan
          });
          _context4.n = 12;
          break;
        case 11:
          _context4.p = 11;
          _t5 = _context4.v;
          console.error(_t5);
          res.status(400).json({
            msg: _t5.message
          });
        case 12:
          return _context4.a(2);
      }
    }, _callee4, null, [[9, 11], [4, 6]]);
  }));
  return function updateDaftarPelatihan(_x7, _x8) {
    return _ref4.apply(this, arguments);
  };
}();
var deleteDaftarPelatihan = exports.deleteDaftarPelatihan = /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(req, res) {
    var id, old, fs, _t6, _t7;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          id = req.params.id;
          _context5.p = 1;
          _context5.n = 2;
          return prisma.data_pelatihan.findUnique({
            where: {
              id_pelatihan: parseInt(id)
            }
          });
        case 2:
          old = _context5.v;
          if (old) {
            _context5.n = 3;
            break;
          }
          return _context5.a(2, res.status(404).json({
            msg: "Data tidak ditemukan!"
          }));
        case 3:
          if (!old.file_url) {
            _context5.n = 8;
            break;
          }
          _context5.n = 4;
          return Promise.resolve().then(function () {
            return _interopRequireWildcard(require("fs"));
          });
        case 4:
          fs = _context5.v;
          _context5.p = 5;
          _context5.n = 6;
          return fs.promises.unlink("uploads/".concat(old.file_url));
        case 6:
          _context5.n = 8;
          break;
        case 7:
          _context5.p = 7;
          _t6 = _context5.v;
          console.warn("File lama tidak ditemukan, skip");
        case 8:
          _context5.n = 9;
          return prisma.data_pelatihan["delete"]({
            where: {
              id_pelatihan: parseInt(id)
            }
          });
        case 9:
          res.status(200).json({
            msg: "Daftar Pelatihan berhasil dihapus!"
          });
          _context5.n = 11;
          break;
        case 10:
          _context5.p = 10;
          _t7 = _context5.v;
          console.error(_t7);
          res.status(404).json({
            msg: "Data tidak ditemukan!"
          });
        case 11:
          return _context5.a(2);
      }
    }, _callee5, null, [[5, 7], [1, 10]]);
  }));
  return function deleteDaftarPelatihan(_x9, _x0) {
    return _ref5.apply(this, arguments);
  };
}();