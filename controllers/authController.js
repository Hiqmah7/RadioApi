const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/User")

exports.register = async (req, res) => {
  const { username, password } = req.body
  const hash = await bcrypt.hash(password, 10)
  const user = new User({ username, password: hash })
  await user.save()
  res.json({ message: "User created" })
}

exports.login = async (req, res) => {
  const { username, password } = req.body
  const user = await User.findOne({ username })
  if (!user) return res.status(400).json({ message: "Invalid credentials" })
  const valid = await bcrypt.compare(password, user.password)
  if (!valid) return res.status(400).json({ message: "Invalid credentials" })
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" })
  res.json({ token })
}