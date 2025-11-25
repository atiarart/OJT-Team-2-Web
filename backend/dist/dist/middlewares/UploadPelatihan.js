"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _multer = _interopRequireDefault(require("multer"));
var _path = _interopRequireDefault(require("path"));
var _fs = _interopRequireDefault(require("fs"));
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var uploadDir = "./uploads/pelatihan";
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
    cb(null, "pelatihan-".concat(Date.now()).concat(ext));
  }
});
var uploadPelatihan = (0, _multer["default"])({
  storage: storage
});
var _default = exports["default"] = uploadPelatihan;