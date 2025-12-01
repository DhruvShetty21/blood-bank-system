const router = require("express").Router();
const verifyJWT = require("../middlewares/verifyJWT");
const {
  createRequest,
  getMyRequests
} = require("../controllers/bloodRequest.controller");

router.post("/", verifyJWT, createRequest);
router.get("/", verifyJWT, getMyRequests);

module.exports = router;
