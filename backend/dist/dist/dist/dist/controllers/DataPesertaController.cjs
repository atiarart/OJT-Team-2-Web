"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.uploadSertifikatPeserta = exports.getSertifikatByNomor = exports.getDataPesertaById = exports.getDataPeserta = exports.createDataPeserta = void 0;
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

// ✅ GET semua peserta
var getDataPeserta = exports.getDataPeserta = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var peserta, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          _context.n = 1;
          return prisma.DataPeserta.findMany({
            include: {
              pendaftar: {
                include: {
                  pelatihanRef: true
                }
              }
            }
          });
        case 1:
          peserta = _context.v;
          res.status(200).json(peserta);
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
  return function getDataPeserta(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();

// ✅ GET peserta by ID
var getDataPesertaById = exports.getDataPesertaById = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var id, peserta, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          id = req.params.id;
          _context2.p = 1;
          _context2.n = 2;
          return prisma.DataPeserta.findUnique({
            where: {
              id: parseInt(id)
            },
            include: {
              pendaftar: {
                include: {
                  pelatihanRef: true
                }
              }
            }
          });
        case 2:
          peserta = _context2.v;
          if (peserta) {
            _context2.n = 3;
            break;
          }
          return _context2.a(2, res.status(404).json({
            msg: "Data peserta tidak ditemukan"
          }));
        case 3:
          res.status(200).json(peserta);
          _context2.n = 5;
          break;
        case 4:
          _context2.p = 4;
          _t2 = _context2.v;
          res.status(500).json({
            msg: _t2.message
          });
        case 5:
          return _context2.a(2);
      }
    }, _callee2, null, [[1, 4]]);
  }));
  return function getDataPesertaById(_x3, _x4) {
    return _ref2.apply(this, arguments);
  };
}();

// ✅ Konfirmasi peserta dari DataPendaftar
var createDataPeserta = exports.createDataPeserta = /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(req, res) {
    var _req$body, id_data_pendaftar, nomorSertifikat, pendaftarId, pendaftar, result, _t3;
    return _regenerator().w(function (_context4) {
      while (1) switch (_context4.p = _context4.n) {
        case 0:
          _req$body = req.body, id_data_pendaftar = _req$body.id_data_pendaftar, nomorSertifikat = _req$body.nomorSertifikat;
          pendaftarId = parseInt(id_data_pendaftar);
          _context4.p = 1;
          _context4.n = 2;
          return prisma.datapendaftar.findUnique({
            where: {
              id: pendaftarId
            }
          });
        case 2:
          pendaftar = _context4.v;
          if (pendaftar) {
            _context4.n = 3;
            break;
          }
          return _context4.a(2, res.status(404).json({
            msg: "Data pendaftar tidak ditemukan!"
          }));
        case 3:
          _context4.n = 4;
          return prisma.$transaction(/*#__PURE__*/function () {
            var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(tx) {
              var pesertaBaru;
              return _regenerator().w(function (_context3) {
                while (1) switch (_context3.n) {
                  case 0:
                    _context3.n = 1;
                    return tx.DataPeserta.create({
                      data: {
                        id_data_pendaftar: pendaftarId,
                        nomorSertifikat: nomorSertifikat || null
                      }
                    });
                  case 1:
                    pesertaBaru = _context3.v;
                    _context3.n = 2;
                    return tx.dataPendaftar.update({
                      where: {
                        id: pendaftarId
                      },
                      data: {
                        status: "TERKONFIRMASI"
                      }
                    });
                  case 2:
                    return _context3.a(2, pesertaBaru);
                }
              }, _callee3);
            }));
            return function (_x7) {
              return _ref4.apply(this, arguments);
            };
          }());
        case 4:
          result = _context4.v;
          res.status(201).json({
            msg: "Peserta berhasil dikonfirmasi!",
            data: result
          });
          _context4.n = 7;
          break;
        case 5:
          _context4.p = 5;
          _t3 = _context4.v;
          if (!(_t3.code === 'P2002')) {
            _context4.n = 6;
            break;
          }
          return _context4.a(2, res.status(409).json({
            msg: "Pendaftar ini sudah dikonfirmasi dan terdaftar sebagai peserta."
          }));
        case 6:
          console.error(_t3);
          res.status(400).json({
            msg: _t3.message
          });
        case 7:
          return _context4.a(2);
      }
    }, _callee4, null, [[1, 5]]);
  }));
  return function createDataPeserta(_x5, _x6) {
    return _ref3.apply(this, arguments);
  };
}();

// ✅ Upload sertifikat PDF
var uploadSertifikatPeserta = exports.uploadSertifikatPeserta = /*#__PURE__*/function () {
  var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(req, res) {
    var id, nomorSertifikat, filePath, updated, _t4;
    return _regenerator().w(function (_context5) {
      while (1) switch (_context5.p = _context5.n) {
        case 0:
          id = req.params.id;
          nomorSertifikat = req.body.nomorSertifikat;
          _context5.p = 1;
          if (req.file) {
            _context5.n = 2;
            break;
          }
          return _context5.a(2, res.status(400).json({
            msg: "File sertifikat belum diunggah!"
          }));
        case 2:
          filePath = "/uploads/sertifikat/".concat(req.file.filename);
          _context5.n = 3;
          return prisma.DataPeserta.update({
            where: {
              id: parseInt(id)
            },
            data: {
              fileSertifikat: filePath,
              nomorSertifikat: (nomorSertifikat === null || nomorSertifikat === void 0 ? void 0 : nomorSertifikat.trim()) || undefined // <-- tambahkan ini
            }
          });
        case 3:
          updated = _context5.v;
          res.status(200).json({
            msg: "Sertifikat berhasil diunggah!",
            data: updated
          });
          _context5.n = 5;
          break;
        case 4:
          _context5.p = 4;
          _t4 = _context5.v;
          res.status(400).json({
            msg: _t4.message
          });
        case 5:
          return _context5.a(2);
      }
    }, _callee5, null, [[1, 4]]);
  }));
  return function uploadSertifikatPeserta(_x8, _x9) {
    return _ref5.apply(this, arguments);
  };
}();

// ✅ Cek sertifikat berdasarkan nomor
var getSertifikatByNomor = exports.getSertifikatByNomor = /*#__PURE__*/function () {
  var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(req, res) {
    var nomor, peserta, _t5;
    return _regenerator().w(function (_context6) {
      while (1) switch (_context6.p = _context6.n) {
        case 0:
          nomor = req.params.nomor;
          _context6.p = 1;
          _context6.n = 2;
          return prisma.DataPeserta.findUnique({
            where: {
              nomorSertifikat: nomor
            },
            include: {
              pendaftar: {
                include: {
                  pelatihanRef: true
                }
              }
            }
          });
        case 2:
          peserta = _context6.v;
          if (peserta) {
            _context6.n = 3;
            break;
          }
          return _context6.a(2, res.status(404).json({
            msg: "Nomor sertifikat tidak ditemukan"
          }));
        case 3:
          res.status(200).json(peserta);
          _context6.n = 5;
          break;
        case 4:
          _context6.p = 4;
          _t5 = _context6.v;
          res.status(500).json({
            msg: _t5.message
          });
        case 5:
          return _context6.a(2);
      }
    }, _callee6, null, [[1, 4]]);
  }));
  return function getSertifikatByNomor(_x0, _x1) {
    return _ref6.apply(this, arguments);
  };
}();