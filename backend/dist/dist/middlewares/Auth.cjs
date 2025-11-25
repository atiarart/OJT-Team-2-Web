"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = auth;
var _jsonwebtoken = _interopRequireDefault(require("jsonwebtoken"));
var _dotenv = _interopRequireDefault(require("dotenv"));
function _interopRequireDefault(e) {
  return e && e.__esModule ? e : {
    "default": e
  };
}
_dotenv["default"].config();
var jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) {
  throw new Error('JWT_SECRET belum di set di .env');
}
function auth(req, res, next) {
  try {
    var authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({
      message: 'No token provide'
    });
    var parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return res.status(401).json({
        message: 'Invalid Authorization header format'
      });
    }
    var token = parts[1];
    _jsonwebtoken["default"].verify(token, jwtSecret, function (err, decoded) {
      if (err) return res.status(401).json({
        message: 'Invalid Token'
      });
      req.user = {
        id: decoded.id,
        username: decoded.username,
        role: decoded.role,
        akses: decoded.akses
      };
      next();
    });
  } catch (err) {
    next(err);
  }
}