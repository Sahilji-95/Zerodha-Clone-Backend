const router = require("express").Router();
const { allPositions } = require("../Controllers/position");
const { authMiddleware } = require("../Middleware/authMiddelware");

router.get("/allPositions", authMiddleware, allPositions);

module.exports = router;
