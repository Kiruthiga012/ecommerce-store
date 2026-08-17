const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        trim: true
    },

    brand: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    discount: {
        type: Number,
        default: 0
    },

    stock: {
        type: Number,
        default: 10
    },

    rating: {
        type: Number,
        default: 4.5
    },

    reviews: {
        type: Number,
        default: 0
    },

    images: [
        {
            type: String
        }
    ],

    featured: {
        type: Boolean,
        default: false
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Product", productSchema);