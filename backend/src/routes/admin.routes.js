const router = require("express").Router();
const verifyJWT = require("../middlewares/verifyJWT");
const isAdmin = require("../middleware/admin.middleware");

const {
  getAllRequests,
  updateRequestStatus,
  getAllDonors,
  getAllPatients,
  getAllDonations,
  getBloodStock
} = require("../controllers/admin.controller");

// Only admin can access these
router.get("/requests", verifyJWT, isAdmin, getAllRequests);
router.put("/requests/:id", verifyJWT, isAdmin, updateRequestStatus);

router.get("/donors", verifyJWT, isAdmin, getAllDonors);
router.get("/patients", verifyJWT, isAdmin, getAllPatients);
router.get("/donations", verifyJWT, isAdmin, getAllDonations);
router.get("/stock", verifyJWT, isAdmin, getBloodStock);

module.exports = router;
