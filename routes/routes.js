const express = require("express");
const router = express.Router();
const { getRamadanTimes } = require("../controllers/prayerController");

router.get("/ramadan", getRamadanTimes);

module.exports = router;
