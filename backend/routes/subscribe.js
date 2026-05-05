const express = require("express");
const router = express.Router();
const { subscribe, getSubscribers } = require("../controllers/subscribeController");
const { protect, adminOnly } = require("../middleware/auth");

router.post("/", subscribe);
router.get("/", protect, adminOnly, getSubscribers);

module.exports = router;
