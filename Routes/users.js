const { Signup, Login } = require("../Controllers/authoController");
const router = require("express").Router();
const { userVerification } = require("../util/middelware");

router.post("/signup", Signup);
router.post("/login", Login);
router.post("/", userVerification);

module.exports = router;
