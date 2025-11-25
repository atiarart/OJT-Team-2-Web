"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _AdminController = require("../controllers/AdminController.js");
var _Auth = _interopRequireDefault(require("../middlewares/Auth.js"));
var _SuperAdminOnly = _interopRequireDefault(require("../middlewares/SuperAdminOnly.js"));
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var router = _express["default"].Router();
router.get('/all', _Auth["default"], _SuperAdminOnly["default"], _AdminController.getAllAdmins);
router.get('/pending', _Auth["default"], _SuperAdminOnly["default"], _AdminController.getAllPendingAdmins);
router.put('/:id/:status', _Auth["default"], _SuperAdminOnly["default"], _AdminController.updateAdminStatus);
var _default = exports["default"] = router;