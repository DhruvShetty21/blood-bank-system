const Donation = require("../models/donation.model");

exports.addDonation = async (req, res) => {
  try {
    const { bloodGroup, units } = req.body;

    const donation = await Donation.create({
      donor: req.user.id,          // FIXED
      bloodGroup,                  // FIXED (was bloodType)
      units
    });

    res.json({ message: "Donation recorded", donation });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.findDonation = async (req, res) => {
  try {
    const donations = await Donation.find({
      donor: req.user.id           // FIXED
    });

    res.json({ donations });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
