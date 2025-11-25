"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _JadwalController = require("../controllers/JadwalController.js");
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var router = _express["default"].Router();
router.get("/", _JadwalController.getAllJadwal);
router.get("/:id", _JadwalController.getJadwalById);
router.post("/", _JadwalController.createJadwal);
router.put("/:id", _JadwalController.updateJadwal);
router["delete"]("/:id", _JadwalController.deleteJadwal);
var _default = exports["default"] = router;