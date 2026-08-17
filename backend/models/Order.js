const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product"
            },

            quantity: {
                type: Number,
                default: 1
            },

            price: Number
        }
    ],

    totalAmount: {
        type: Number,
        required: true
    },

    paymentMethod: {
        type: String,
        default: "Cash on Delivery"
    },

    paymentStatus: {
        type: String,
        enum: ["Pending","Paid"],
        default: "Pending"
    },

    orderStatus: {
        type: String,
        enum: ["Pending","Packed","Shipped","Delivered","Cancelled"],
        default: "Pending"
    },

    shippingAddress: {
        type: String,
        required: true
    }
},
{
    timestamps: true
});

module.exports = mongoose.model("Order", orderSchema);