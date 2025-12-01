const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: String,
        email: {type:String, required : true},
        password: String,
        role: {type:String, enum: ["admin","donor","patient"]}
    },
    {timestamps: true}
);

module.exports = mongoose.model("User", userSchema);