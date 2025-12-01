const User = require("../models/user.model");
const BloodRequest = require("../models/bloodRequest.model");
const Donation = require("../models/donation.model");

exports.getAllRequests = async (req, res) => {
  const requests = await BloodRequest.find().populate("patient", "name email");
//   the populate is used for getting all the blood requests where the object id matches the 
// patient id and then it takes the name and email field from there
  res.json({ requests });
};

exports.updateRequestStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const request = await BloodRequest.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );

  res.json({ message: "Updated", request });
};

exports.getAllDonors = async (req, res) => {
  const donors = await User.find({ role: "donor" }).select("name email").lean();
  // lean returns the simple object

  const donations = await Donation.find().select("donor bloodGroup units createdAt");

  const data = donors.map(donor => ({
    ...donor,
    donations: donations.filter(d => donor._id.toString() === d.donor.toString())
  }));
  res.json({ donors: data });
};

exports.getAllPatients = async (req, res) => {
  const patients = await User.find({ role: "patient" }).select("name email").lean();

  const requests = await BloodRequest.find().select("patient bloodGroup status createdAt");

  const data = patients.map(p => ({
    ...p,
    requests : requests.filter(r => r.patient.toString() === p._id.toString())
  }));
  res.json({ patients: data });
};

exports.getAllDonations = async (req, res) => {
  const donations = await Donation.find().populate("donor", "name email");
  res.json({ donations });
};

exports.getBloodStock = async (req, res) => {
  const donations = await Donation.aggregate([
    {
      $group: {
        _id: "$bloodGroup",
        totalUnits: { $sum: "$units" }
      }
    }
  ]);

  res.json({ stock: donations });
};
