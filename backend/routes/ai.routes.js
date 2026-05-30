const express = require("express");

const router = express.Router();

const aiController = require("../controllers/ai.controller");

router.post("/review", aiController.reviewCode);

module.exports = router;