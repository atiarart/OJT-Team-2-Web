"use strict";

var _express = _interopRequireDefault(require("express"));
var _cors = _interopRequireDefault(require("cors"));
var _dotenv = _interopRequireDefault(require("dotenv"));
var _DataPendaftarRoute = _interopRequireDefault(require("./routes/DataPendaftarRoute.js"));
var _JadwalRoutes = _interopRequireDefault(require("./routes/JadwalRoutes.js"));
var _KategoriPelatihanRoute = _interopRequireDefault(require("./routes/KategoriPelatihanRoute.js"));
var _DaftarPelatihanRoute = _interopRequireDefault(require("./routes/DaftarPelatihanRoute.js"));
var _DataPesertaRoute = _interopRequireDefault(require("./routes/DataPesertaRoute.js"));
var _SertifikatRoute = _interopRequireDefault(require("./routes/SertifikatRoute.js"));
var _AuthRoute = _interopRequireDefault(require("./routes/AuthRoute.js"));
var _AdminRoute = _interopRequireDefault(require("./routes/AdminRoute.js"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
// import pelatihanRoutes from "./routes/PelatihanRoutes.js"

// import DataPendaftar from "./routes/DataPendaftarRoute.js";

_dotenv["default"].config();
var app = (0, _express["default"])();

// middleware
app.use((0, _cors["default"])({
  origin: ["http://localhost:5173", "https://geo-mandiri-kreasi.pblweb0201.cloud"]
}));
app.use(_express["default"].urlencoded({
  extended: true
}));
app.use(_express["default"].json());

// app.use('/api', DataPendaftar)
app.use("/api/auth", _AuthRoute["default"]);
app.use("/api/admin", _AdminRoute["default"]);
app.use("/kategori-pelatihan", _KategoriPelatihanRoute["default"]);
app.use("/daftar-pelatihan", _DaftarPelatihanRoute["default"]);
app.use("/api", _DataPesertaRoute["default"]);
app.use("/api", _SertifikatRoute["default"]);
app.use("/uploads/pelatihan", _express["default"]["static"]("uploads/pelatihan"));
app.use("/uploads/bukti", _express["default"]["static"]("uploads/bukti"));
app.use("/uploads/sertifikat", _express["default"]["static"]("uploads/sertifikat"));
app.use(function (err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).json({
    error: err.message || "Internal Server Error"
  });
});

// routes
app.use("/api/data-pendaftar", _DataPendaftarRoute["default"]); // untuk admin
app.use("/api/jadwal", _JadwalRoutes["default"]); // untuk user
// app.use("/api/pelatihan", pelatihanRoutes);

// jalankan server
var PORT = process.env.APP_PORT || 5000;
app.listen(PORT, function () {
  console.log("\uD83D\uDE80 Server berjalan di port ".concat(PORT));
});