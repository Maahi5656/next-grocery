import mongoose, { Schema } from "mongoose";

// create message schema
const messageSchema = new Schema({
    customer_name: {
        type: String,
        required: true
    },
    customer_email: {
        type: String,
        required: true
    },
    customer_phone: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    message_info: {
        type: String,
        required: true
    }
});

const Message = mongoose.models.Message || mongoose.model("Message", messageSchema);

export default Message;