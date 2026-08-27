import mongoose, { Schema } from "mongoose";
import { type } from "os";

// Create Product Schema
const productSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    original_price: {
        type: Number,
        required: true
    },
    discount_price: {
        type: Number,
        required: false,
        default: 0
    },
    net_price: {
        type: Number,
        required: true,
    },
    image: {
        type: String,
        required: false
    },
    category: {
        type: String,
        required: true,
        default: null
    },
    description: { 
        type: String,
        required: false
    },
    // quantity_ordered: {
    //     type: Number,
    //     required: false,
    //     default: 0
    // },
    quantityInStock: {
        type: Number,
        required: true,
        min: 0
    },
    stockStatus: {
        type: String,
        required: false,
        default: null
    },
    // unit: {
    //     type: String,
    //     required: true,
    //     enum: [ "Piece", "Pack", "Box","Packet","Bag","Bottle","Jar","Can","Carton","Pouch","Tube","Roll","Bunch","Dozen","Tray","Kilogram","Gram","Liter","Milliliter"]
    // }
    units: {
        name: {
            type: String,
            required: true,
        },
        abbreviation: {
            type: String,
            required: true,
        }
    }
},{ timestamps: true });

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;