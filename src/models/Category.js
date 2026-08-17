import mongoose, { Schema } from "mongoose";

// Create Category Schema
const categorySchema = new Schema({
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    }
});

const Category = mongoose.models.Category || mongoose.model("Category", categorySchema);

export default Category;