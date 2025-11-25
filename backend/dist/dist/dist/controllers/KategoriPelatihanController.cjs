"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.updateKategoriPelatihan = exports.getKategoriWithPelatihan = exports.getKategoriPelatihanById = exports.getKategoriPelatihan = exports.deleteKategoriPelatihan = exports.createKategoriPelatihan = void 0;
var _client = require("@prisma/client");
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
var getKategoriPelatihan = exports.getKategoriPelatihan = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var response, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          _context.n = 1;
          return prisma.kategori_pelatihan.findMany();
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
  return function getKategoriPelatihan(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
var getKategoriPelatihanById = exports.getKategoriPelatihanById = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var response, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          _context2.n = 1;
          return prisma.kategori_pelatihan.findUnique({
            where: {
              id_kategori: parseInt(req.params.id)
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
  return function getKategoriPelatihanById(_x3, _x4) {
    return _ref2.apply(this, arguments);
  };
}();
var createKategoriPelatihan = exports.createKategoriPelatihan = /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(req, res) {
    var nama_kategori, KategoriPelatihan, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          nama_kategori = req.body.nama_kategori;
          _context3.p = 1;
          _context3.n = 2;
          return prisma.kategori_pelatihan.create({
            data: {
              nama_kategori: nama_kategori
            }
          });
        case 2:
          KategoriPelatihan = _context3.v;
          res.status(201).json({
            msg: "Data Pendaftar berhasil ditambahkan!",
            data: KategoriPelatihan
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
  return function createKategoriPelatihan(_x5, _x6) {
    return _ref3.apply(this, arguments);
  };
}();
var updateKategoriPelatihan = exports.updateKategoriPelatihan = /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(req, res) {
    var id, nama_kategori, KategoriPelatihan, _t4;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          id = req.params.id;
          nama_kategori = req.body.nama_kategori;
          _context4.p = 1;
          _context4.n = 2;
          return prisma.kategori_pelatihan.update({
            where: {
              id_kategori: parseInt(id)
            },
            data: {
              nama_kategori: nama_kategori
            }
          });
        case 2:
          KategoriPelatihan = _context4.v;
          res.status(200).json({
            msg: "Data Pendaftar berhasil diperbaharui!",
            data: KategoriPelatihan
          });
          _context4.n = 4;
          break;
        case 3:
          _context4.p = 3;
          _t4 = _context4.v;
          console.error(_t4);
          res.status(400).json({
            msg: _t4.message
          });
        case 4:
          return _context4.a(2);
      }
    }, _callee4, null, [[1, 3]]);
  }));
  return function updateKategoriPelatihan(_x7, _x8) {
    return _ref4.apply(this, arguments);
  };
}();
var deleteKategoriPelatihan = exports.deleteKategoriPelatihan = /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(req, res) {
    var id, deleted, _t5;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          id = req.params.id;
          console.log("🟢 ID yang dikirim dari frontend:", id);
          _context5.p = 1;
          _context5.n = 2;
          return prisma.kategori_pelatihan["delete"]({
            where: {
              id_kategori: parseInt(id)
            }
          });
        case 2:
          deleted = _context5.v;
          console.log("✅ Data berhasil dihapus:", deleted);
          res.status(200).json({
            msg: "Data berhasil dihapus!",
            data: deleted
          });
          _context5.n = 4;
          break;
        case 3:
          _context5.p = 3;
          _t5 = _context5.v;
          console.error("❌ Gagal hapus kategori:", _t5);
          if (_t5.code === "P2025") {
            // Record tidak ditemukan
            res.status(404).json({
              msg: "Data tidak ditemukan!"
            });
          } else {
            // Error lain
            res.status(500).json({
              msg: "Terjadi kesalahan pada server!"
            });
          }
        case 4:
          return _context5.a(2);
      }
    }, _callee5, null, [[1, 3]]);
  }));
  return function deleteKategoriPelatihan(_x9, _x0) {
    return _ref5.apply(this, arguments);
  };
}();
var getKategoriWithPelatihan = exports.getKategoriWithPelatihan = /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(req, res) {
    var kategori, _t6;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          _context6.p = 0;
          _context6.n = 1;
          return prisma.kategori_pelatihan.findMany({
            include: {
              // pastikan nama relasi sama dengan di schema prisma:
              // di schema kamu relasinya bernama `data` (lihat model kategori_pelatihan)
              data: {
                select: {
                  id_pelatihan: true,
                  nama_pelatihan: true,
                  tujuan: true,
                  persyaratan: true,
                  materi_pembelajaran: true,
                  instruktur: true,
                  sertifikasi: true,
                  metode_pembelajaran: true,
                  biaya: true,
                  fasilitas: true,
                  contact: true,
                  id_kategori: true
                }
              }
            }
          });
        case 1:
          kategori = _context6.v;
          return _context6.a(2, res.status(200).json(kategori));
        case 2:
          _context6.p = 2;
          _t6 = _context6.v;
          console.error(_t6);
          return _context6.a(2, res.status(500).json({
            msg: _t6.message
          }));
      }
    }, _callee6, null, [[0, 2]]);
  }));
  return function getKategoriWithPelatihan(_x1, _x10) {
    return _ref6.apply(this, arguments);
  };
}();