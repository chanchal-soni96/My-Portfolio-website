import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    senderName: {
        type: String,
        required: [true, "Sender name is required"],
        trim: true,
        minlength: [2, "Name must contain at least 2 characters!"],
    },
    senderEmail: {
        type: String,
        required: [true, "Email is required"],
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },

    message: {
    type: String,
    required: [true, "Message is required"],
    trim: true,
    minlength: [2, "Message must contain at least 2 characters!"],
},
    createdAt: {
    type: Date,
    default: Date.now
},
});

export const Message = mongoose.model("Message", messageSchema);