"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _KategoriPelatihanController = require("../controllers/KategoriPelatihanController.js");
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var router = _express["default"].Router();
router.get('/', _KategoriPelatihanController.getKategoriPelatihan);
router.get('/:id', _KategoriPelatihanController.getKategoriPelatihanById);
router.post('/', _KategoriPelatihanController.createKategoriPelatihan);
router.put('/:id', _KategoriPelatihanController.updateKategoriPelatihan);
router["delete"]('/:id', _KategoriPelatihanController.deleteKategoriPelatihan);
router.get("/", _KategoriPelatihanController.getKategoriWithPelatihan);
var _default = exports["default"] = router;