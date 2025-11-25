"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.uploadBuktiMiddleware = void 0;
var _multer = _interopRequireDefault(require("multer"));
var _path = _interopRequireDefault(require("path"));
var _fs = _interopRequireDefault(require("fs"));
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
// --- KONFIGURASI KHUSUS BUKTI PEMBAYARAN ---

// Direktori tempat file bukti pembayaran akan disimpan
var uploadDirBukti = "./uploads/bukti";
if (!_fs["default"].existsSync(uploadDirBukti)) {
  _fs["default"].mkdirSync(uploadDirBukti, {
    recursive: true
  });
}

// Konfigurasi penyimpanan file untuk bukti pembayaran
var storageBukti = _multer["default"].diskStorage({
  destination: function destination(req, file, cb) {
    cb(null, uploadDirBukti);
  },
  filename: function filename(req, file, cb) {
    var ext = _path["default"].extname(file.originalname);
    // Menggunakan id pendaftar + timestamp
    var id = req.body.id_data_pendaftar || 'temp';
    var uniqueName = "bukti-bayar-".concat(id, "-").concat(Date.now()).concat(ext);
    cb(null, uniqueName);
  }
});

// Filter untuk menerima Gambar (JPG/PNG) atau PDF
var fileFilterBukti = function fileFilterBukti(req, file, cb) {
  if (file.mimetype === "application/pdf" || file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
    cb(null, true);
  } else {
    cb(new Error("Hanya file PDF, JPEG, atau PNG yang diizinkan untuk bukti pembayaran!"), false);
  }
};

// Instance Multer yang diekspor untuk Bukti Pembayaran
var uploadBuktiMiddleware = exports.uploadBuktiMiddleware = (0, _multer["default"])({
  storage: storageBukti,
  fileFilter: fileFilterBukti,
  limits: {
    fileSize: 5 * 1024 * 1024
  } // Maks 5MB
});