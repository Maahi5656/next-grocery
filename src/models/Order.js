import mongoose, { Schema } from "mongoose";

// Create Order Status
const orderSchema = ({
    customerId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: [
        {
            productId: {
                type: Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },

            quantity: {
                type: Number,
                required: true,
                min: 1
            },
            price: {
                type: Number,
                required: true
            }
        }
    ],

    totalAmount: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ["placed", "confirmed", "out for delivery", "completed", "cancelled"],
        default: "placed"
    },

    shippingAddress: {
        fullname: String,
        phone: String,
        address: String,
        city: String,
        postalCode: String
    },

    review: {
        rating: {
            type: Number,
            min: 1,
            max: 5
        },
        comment: {
            type: String,
        },
        createdAt: {
            type: Date
        }
    }
},{timestamps: true});

const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

export default Order;