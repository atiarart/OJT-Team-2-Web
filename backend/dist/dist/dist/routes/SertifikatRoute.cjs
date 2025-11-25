"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _UploadSertifikat = require("../middlewares/UploadSertifikat.js");
var _SertifikatController = require("../controllers/SertifikatController.js");
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var router = _express["default"].Router();
router.post("/upload", _UploadSertifikat.uploadMiddleware.single("fileSertifikat"), _SertifikatController.uploadSertifikat);
router.get("/cek", _SertifikatController.cekSertifikat);
router.get("/download/:id", _SertifikatController.downloadSertifikat);
var _default = exports["default"] = router;