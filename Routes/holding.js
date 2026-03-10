const router = require("express").Router();
const { allHoldings } = require("../Controllers/holding");
const { authMiddleware } = require("../Middleware/authMiddelware");

router.get("/allHoldings", authMiddleware, allHoldings);

module.exports = router;
