const router = require("express").Router();
const { allOrders, newOrder } = require("../Controllers/order");
const { authMiddleware } = require("../Middleware/authMiddelware");

router.get("/allOrders", authMiddleware, allOrders);
router.post("/newOrder", authMiddleware, newOrder);

module.exports = router;
