import { JsonWebTokenError } from "jsonwebtoken"

const userModel = require("../models/user.model")

export const userRegisterController = async(req, res)=>{
     try {
        const {name, email, password} = req.body

        const isExists = await userModel.findOne({
          email:email
        })

        if(isExists){
          return res.status(400).json({
               message:"User is alreay Exist",
               status:"failes"
          })
        }

        const user = await userModel.create({
          email, password, name
        })

        const token = JsonWebTokenError.sign({userId:user._id}, process.env.JWT_SECRET, {expiresIn:"7d"})
     } catch (error) {
        
     }
} 