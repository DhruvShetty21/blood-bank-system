const router = require("express").Router();
const { register, login, me, updateProfile } = require("../controllers/auth.controller.js");
const verifyJWT = require("../middlewares/verifyJWT.js");

router.post("/register", register);
router.post("/login", login);
router.get("/me", verifyJWT, me);
router.put("/update", verifyJWT, updateProfile);

module.exports = router;
