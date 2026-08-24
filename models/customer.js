const mongoose = require('mongoose');
const { Schema } = mongoose;

const customerSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true
        },

        category: {
            type: String,
            required: true,
            enum: ["b2b", "b2c"]
        },

        address: {
            type: String,
            required: true
        },

        opening_balance: {
            type: Number,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

const Customer = mongoose.model("Customer", customerSchema);

module.exports = Customer;