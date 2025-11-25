"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.uploadSertifikat = exports.downloadSertifikat = exports.cekSertifikat = void 0;
var _client = require("@prisma/client");
var _path = _interopRequireDefault(require("path"));
var _fs = _interopRequireDefault(require("fs"));
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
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
// Base path untuk file fisik sertifikat
var UPLOAD_DIR = _path["default"].join(process.cwd(), 'uploads', 'sertifikat');

// 1. Upload sertifikat
var uploadSertifikat = exports.uploadSertifikat = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(req, res) {
    var _req$body, id_data_pendaftar, nomorSertifikat, nomorSertifikatBersih, fileName, peserta, _t;
    return _regenerator().w(function (_context) {
      while (1) switch (_context.p = _context.n) {
        case 0:
          _context.p = 0;
          _req$body = req.body, id_data_pendaftar = _req$body.id_data_pendaftar, nomorSertifikat = _req$body.nomorSertifikat; // Bersihkan spasi dari nomor sertifikat saat menyimpan
          nomorSertifikatBersih = nomorSertifikat ? nomorSertifikat.trim() : null; // Path relatif yang disimpan di DB (misal: uploads/sertifikat/namafile.pdf)
          fileName = req.file ? req.file.filename : null;
          _context.n = 1;
          return prisma.DataPeserta.update({
            where: {
              id_data_pendaftar: Number(id_data_pendaftar)
            },
            data: {
              nomorSertifikat: nomorSertifikatBersih,
              fileSertifikat: fileName
            }
          });
        case 1:
          peserta = _context.v;
          res.json({
            message: "Sertifikat berhasil diupload",
            data: peserta
          });
          _context.n = 3;
          break;
        case 2:
          _context.p = 2;
          _t = _context.v;
          console.error("ERROR ASLI UPLOAD:", _t);
          res.status(500).json({
            message: "Gagal upload sertifikat",
            errorDetail: _t.message
          });
        case 3:
          return _context.a(2);
      }
    }, _callee, null, [[0, 2]]);
  }));
  return function uploadSertifikat(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();

// 2. Cek sertifikat (pencarian nomor)
var cekSertifikat = exports.cekSertifikat = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(req, res) {
    var nomor, nomorBersih, peserta, _t2;
    return _regenerator().w(function (_context2) {
      while (1) switch (_context2.p = _context2.n) {
        case 0:
          _context2.p = 0;
          nomor = req.query.nomor;
          if (nomor) {
            _context2.n = 1;
            break;
          }
          return _context2.a(2, res.status(400).json({
            message: "Nomor sertifikat diperlukan."
          }));
        case 1:
          // Membersihkan spasi pada input user sebelum mencari
          nomorBersih = nomor.trim(); // Menggunakan findUnique karena nomorSertifikat adalah @unique
          _context2.n = 2;
          return prisma.DataPeserta.findUnique({
            where: {
              nomorSertifikat: nomorBersih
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
            message: "Nomor sertifikat tidak ditemukan"
          }));
        case 3:
          res.json(peserta);
          _context2.n = 5;
          break;
        case 4:
          _context2.p = 4;
          _t2 = _context2.v;
          console.error(_t2);
          res.status(500).json({
            message: "Terjadi kesalahan server saat mencari data."
          });
        case 5:
          return _context2.a(2);
      }
    }, _callee2, null, [[0, 4]]);
  }));
  return function cekSertifikat(_x3, _x4) {
    return _ref2.apply(this, arguments);
  };
}();

// 3. Download Sertifikat
var downloadSertifikat = exports.downloadSertifikat = /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(req, res) {
    var id, peserta, filePath, namaPesertaBersih, downloadFileName, _t3;
    return _regenerator().w(function (_context3) {
      while (1) switch (_context3.p = _context3.n) {
        case 0:
          id = req.params.id; // ID dari dataPeserta (DataPeserta.id)
          _context3.p = 1;
          _context3.n = 2;
          return prisma.DataPeserta.findUnique({
            where: {
              id: parseInt(id)
            },
            include: {
              pendaftar: true
            }
          });
        case 2:
          peserta = _context3.v;
          if (!(!peserta || !peserta.fileSertifikat)) {
            _context3.n = 3;
            break;
          }
          return _context3.a(2, res.status(404).json({
            message: "File tidak ditemukan atau belum diunggah."
          }));
        case 3:
          // Tentukan path absolut file dari path relatif yang tersimpan di DB
          filePath = _path["default"].join(process.cwd(), peserta.fileSertifikat);
          if (_fs["default"].existsSync(filePath)) {
            _context3.n = 4;
            break;
          }
          return _context3.a(2, res.status(404).json({
            message: "File fisik tidak ditemukan di server."
          }));
        case 4:
          // Tentukan nama file yang akan diunduh
          namaPesertaBersih = peserta.pendaftar.namaPeserta.replace(/[^a-zA-Z0-9]/g, '_');
          downloadFileName = "Sertifikat_".concat(peserta.nomorSertifikat, "_").concat(namaPesertaBersih, ".pdf");
          res.download(filePath, downloadFileName, function (err) {
            if (err) {
              console.error("Download Error:", err);
              return res.status(500).json({
                message: "Gagal memproses unduhan file."
              });
            }
          });
          _context3.n = 6;
          break;
        case 5:
          _context3.p = 5;
          _t3 = _context3.v;
          console.error(_t3);
          res.status(500).json({
            message: "Terjadi kesalahan saat download file"
          });
        case 6:
          return _context3.a(2);
      }
    }, _callee3, null, [[1, 5]]);
  }));
  return function downloadSertifikat(_x5, _x6) {
    return _ref3.apply(this, arguments);
  };
}();