const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema = mongoose.Schema({
    email:{
        type:String,
        required:[true, "email is required"],
        trim:true,
        lowercase:true,
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Please fill a valid email address"],
        unique:[true, "email already exists"]
    },

    name:{
        type:String,
        required:[true, "name is required"],
        trim:true
    },

    password:{
        type:String,
        required:[true, "password is required"],
    },
   
},{
    timeStamps:true 
})

userSchema.pre("save", async function(next){
    if(!this.isModified("password")){
        return next();
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
})
