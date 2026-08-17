import mongoose, { Schema } from "mongoose";

// create customer schema
const customerSchema = new Schema({
    name: {
        type: String,
        required: false
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    phone: {
        type: String,
        required: false
    },
    order_list: {
        type: [String],
        required: false
    },
    number_of_orders: {
        type: Number,
        required: false
    }
});

const Customer = mongoose.models.Customer || mongoose.model("Customer", customerSchema);

export default Customer;