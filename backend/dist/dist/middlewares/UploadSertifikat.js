"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.uploadMiddleware = void 0;
var _multer = _interopRequireDefault(require("multer"));
var _path = _interopRequireDefault(require("path"));
var _fs = _interopRequireDefault(require("fs"));
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var uploadDir = "./uploads/sertifikat";
if (!_fs["default"].existsSync(uploadDir)) {
  _fs["default"].mkdirSync(uploadDir, {
    recursive: true
  });
}
var storage = _multer["default"].diskStorage({
  destination: function destination(req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function filename(req, file, cb) {
    var ext = _path["default"].extname(file.originalname);
    cb(null, "sertifikat-".concat(Date.now()).concat(ext));
  }
});

// hanya PDF
var fileFilter = function fileFilter(req, file, cb) {
  if (file.mimetype === "application/pdf") cb(null, true);else cb(new Error("Hanya file PDF yang diizinkan!"), false);
};
var uploadMiddleware = exports.uploadMiddleware = (0, _multer["default"])({
  storage: storage,
  fileFilter: fileFilter
});