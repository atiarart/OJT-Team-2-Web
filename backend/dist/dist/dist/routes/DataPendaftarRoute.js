"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _DataPendaftarController = require("../controllers/DataPendaftarController.js");
var _BuktiBayar = require("../middlewares/BuktiBayar.js");
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var router = _express["default"].Router();
router.get('/', _DataPendaftarController.getDataPendaftar);
router.get('/:id', _DataPendaftarController.getDataPendaftarById);
router.post('/', _DataPendaftarController.createDataPendaftar);
router.put('/:id', _DataPendaftarController.updateDataPendaftar);
router["delete"]('/:id', _DataPendaftarController.deleteDataPendaftar);
router.post("/data-peserta/konfirmasi", _BuktiBayar.uploadBuktiMiddleware.single('buktiDaftarUlang'), _DataPendaftarController.uploadBuktiDanKonfirmasi);
var _default = exports["default"] = router;