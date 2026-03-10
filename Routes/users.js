const {
  Signup,
  Login,
  EditProfile,
} = require("../Controllers/authoController");
const router = require("express").Router();
const { userVerification } = require("../util/middelware");

router.post("/signup", Signup);
router.post("/login", Login);
router.put("/editprofile", userVerification, EditProfile);

module.exports = router;
