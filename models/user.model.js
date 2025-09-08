import { kMaxLength } from "buffer";
import mongoose from "mongoose";
import { type } from "os";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Username is required'],
        trim: true,
        minlength: 2,
        maxlength: 50
    },

    email: {
        type: String,
        required: [true, 'email is required'],
        trim: true,
        unique: true,
        loweercase: true,
        match: [/\S+@\S+\.\S/, 'Please enter a valid email']
    },

    password: {
        type: String,
        required: [true, 'User password is required'],
        minlength: [8, 'User password must be at least 8 characters long']
    },

    role: {
        type: String,
        enum: ['Teacher', 'Student'],
        requuired: true
    }
},
{ timestamps: true }
);