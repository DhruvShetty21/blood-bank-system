const User = require("../models/user.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    const {name,email,password,role} = req.body;

    try{
        const exists = await User.findOne({email});
        if(exists) return res.status(400).json({message: "Email already exists"});

        const hash = await bcrypt.hash(password, 10);
        const new_user = await User.create({
            name,
            email,
            password:hash,
            role
        });

        res.status(200).json({message: "User created successfully"});
    }catch(err)
    {
        res.status(400).json({message: err.message});
    }
};

exports.login = async(req, res) => {
    try{
        const {email, password} = req.body;

        const user = await User.findOne({email});
        if(!user) return res.status(400).json({message: "the user does not exist"});

        const comparison = await bcrypt.compare(password, user.password);
        if(!comparison) return res.status(400).json({message: "Incorrect password"});

        const token = jwt.sign(
            {id:user._id, role: user.role},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                role: user.role
            }
        });
    }catch(err)
    {
        res.status(500).json({message: err.message});
    }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-passwordHash");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, role } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, role },
      { new: true }
    ).select("-password");

    res.json({message: "Profile updated", user: user });
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
};
