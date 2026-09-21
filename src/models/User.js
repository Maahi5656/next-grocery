import mongoose, { Schema } from "mongoose";

// Create User Schema
const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: false
    },
    fullname: {
        type: String,
        required: false
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phone: {
        type: Number,
        required: false
    },
    password: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: false
    },
    gender: {
        type: String,
        enum: ["male", "female"],
        // default: "customer",
        required: false
    },
    userType: {
        type: String,
        enum: ["customer", "admin"],
        default: "customer",
        required: true
    },
    
},{ timestamps: true });

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;