import mongoose, { Schema } from "mongoose";

// Create Product Schema
const productSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    discount: {
        type: Number,
        required: false,
        default: 0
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
    unit: {
        type: String,
        required: true,
        enum: [ "Piece", "Pack", "Box","Packet","Bag","Bottle","Jar","Can","Carton","Pouch","Tube","Roll","Bunch","Dozen","Tray","Kilogram","Gram","Liter","Milliliter"]
    }
    // units: {
    //     name: {
    //         type: String,
    //         required: true,
    //         enum: [ "Piece", "Pack", "Box","Packet","Bag","Bottle","Jar","Can","Carton","Pouch","Tube","Roll","Bunch","Dozen","Tray","Kilogram","Gram","Liter","Milliliter"]
    //     },
    //     abbreviation: {
    //         type: String,
    //         required: true,
    //         enum: ["pc", "pack","box", "pkt", "bag", "btl", "jar", "can", "ctn", "pouch", "tube", "roll", "bunch", "doz", "tray", "kg", "g", "L", "ml"]
    //     }
    // }
},{ timestamps: true });

const Product = mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;