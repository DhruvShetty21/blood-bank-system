const router = require("express").Router();
const verifyJWT = require("../middlewares/verifyJWT");
const { addDonation, findDonation } = require("../controllers/donation.controller");

router.post("/", verifyJWT, addDonation);       // Add donation
router.get("/", verifyJWT, findDonation);     // Get donor history

module.exports = router;
