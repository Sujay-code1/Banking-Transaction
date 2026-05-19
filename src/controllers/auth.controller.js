const userModel = require("../models/user.model")
const JsonWebToken = require("jsonwebtoken")
const bcrypt = require("bcryptjs")

const userRegisterController = async (req, res) => {
  try {
    const { name, email, password } = req.body

    const isExists = await userModel.findOne({
      email: email
    })

    if (isExists) {
      return res.status(400).json({
        message: "User already exists",
        status: "failed"
      })
    }

    const user = await userModel.create({
      email,
      password,
      name
    })

    const token = JsonWebToken.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })
    res.cookie("token", token)
    return res.status(201).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      },
      token
    })


  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "Internal server error" })
  }
}


const userLoginController = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await userModel.findOne({ email })

    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
        status: "failed"
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid email or password",
        status: "failed"
      })
    }

    const token = JsonWebToken.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })
    res.cookie("token", token)

    return res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      },
      token
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ message: "Internal server error" })
  }
}

module.exports = { userRegisterController, userLoginController }
