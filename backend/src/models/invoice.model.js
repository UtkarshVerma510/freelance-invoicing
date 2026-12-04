const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema({
    proposalId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: "Proposal",
        required: [true, "clientId is required"],
        unique: true
    },
    freelancerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "freelancerId is required"]
    },
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: [true, "clientId is required"]
    },
    amount: {
        type: Number, 
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ["PAID", "UNPAID"],
        default: "UNPAID"
    }
}, {timestamps: true})

const Invoice = mongoose.model("Invoice", invoiceSchema);

module.exports = Invoice
