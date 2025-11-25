"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = superAdminOnly;
function superAdminOnly(req, res, next) {
  if (req.user.role !== 'superadmin') {
    return res.status(403).json({
      message: 'Hanya superadmin yang bisa mengakses'
    });
  }
  next();
}