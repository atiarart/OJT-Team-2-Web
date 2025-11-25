"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _DataPesertaController = require("../controllers/DataPesertaController.js");
var _UploadSertifikat = require("../middlewares/UploadSertifikat.js");
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var router = _express["default"].Router();
router.get("/data-peserta", _DataPesertaController.getDataPeserta);
router.get("/data-peserta/:id", _DataPesertaController.getDataPesertaById);
router.post("/data-peserta", _DataPesertaController.createDataPeserta);
router.post("/data-peserta/upload/:id", _UploadSertifikat.uploadMiddleware.single("file"), _DataPesertaController.uploadSertifikatPeserta);
router.get("/sertifikat/:nomor", _DataPesertaController.getSertifikatByNomor);
// router.get("/konfirmasi", getPesertaTerkonfirmasi);
var _default = exports["default"] = router;