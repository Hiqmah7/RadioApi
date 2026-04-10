const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/User")
const { registerSchema, loginSchema } = require("../validators/authValidator")

exports.register = async (req, res) => {
  try {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ success: false, message: "Validation failed", error: error.details[0].message });

    const { username, email, password, role } = req.body
    const hash = await bcrypt.hash(password, 10)
    const user = new User({ username, email, password: hash, role: role || "user" })
    await user.save()
    res.json({ success: true, message: "User created" })
  } catch (err) {
    res.status(400).json({ success: false, message: "Registration failed", error: err.message })
  }
}

exports.login = async (req, res) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ success: false, message: "Validation failed", error: error.details[0].message });

    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ success: false, message: "Invalid credentials" })
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) return res.status(400).json({ success: false, message: "Invalid credentials" })
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" })
    res.json({ success: true, token })
  } catch (err) {
    res.status(500).json({ success: false, message: "Login failed", error: err.message })
  }
}