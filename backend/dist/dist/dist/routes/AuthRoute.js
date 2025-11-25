"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _express = _interopRequireDefault(require("express"));
var _AuthController = _interopRequireDefault(require("../controllers/AuthController.js"));
var _Auth = _interopRequireDefault(require("../middlewares/Auth.js"));
var _SuperAdminOnly = _interopRequireDefault(require("../middlewares/SuperAdminOnly.js"));
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
var router = _express["default"].Router();
router.post('/register', _AuthController["default"].register);
router.post('/login', _AuthController["default"].login);
router.get('/dashboard', _Auth["default"], function (req, res) {
  res.json({
    message: 'Selamat Datang',
    user: req.user
  });
});
var _default = exports["default"] = router;