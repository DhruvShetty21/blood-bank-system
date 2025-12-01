const BloodRequest = require("../models/bloodRequest.model");

exports.createRequest = async(req, res) =>
{
    try{
        const {bloodGroup} = req.body;
        
        const request = await BloodRequest.create({
            patient: req.user.id,
            bloodGroup
        });
        res.json({ message: "Request submitted", request });
    }catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyRequests = async (req, res) => {
  try {
    const requests = await BloodRequest.find({ patient: req.user.id });

    res.json({ requests });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};