"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _DaftarPelatihanController = require("../controllers/DaftarPelatihanController.js");
var _UploadPelatihan = _interopRequireDefault(require("../middlewares/UploadPelatihan.js"));
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var router = _express["default"].Router();
router.get('/', _DaftarPelatihanController.getDaftarPelatihan);
router.get('/:id', _DaftarPelatihanController.getDaftarPelatihanById);
router.post('/', _UploadPelatihan["default"].single('file'), _DaftarPelatihanController.createDaftarPelatihan);
router.put('/:id', _UploadPelatihan["default"].single('file'), _DaftarPelatihanController.updateDaftarPelatihan);
router["delete"]('/:id', _DaftarPelatihanController.deleteDaftarPelatihan);
var _default = exports["default"] = router;