const Admin = require("../models/authModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
    const { username, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 12)

        const admin = new Admin({
            username,
            password:hashedPassword

        });

        await admin.save();
        res.json({ message: "Admin added successfully" })
    }

    catch (err) {
        res.status(500).json({ message: "Error" })
    }
}



exports.login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const admin = await Admin.findOne({ username });
        if (!admin) return res.status(404).json({ message: "Admin not found" });

        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch)
            return res.status(401).json({ message: "Wrong Password" });

        const token = jwt.sign(
            { id: admin._id, role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }

        );
        res.json({ token });

    }
    catch (err) {
        res.status(500).json({ message: "Error" })
    }
  }