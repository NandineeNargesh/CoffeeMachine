const mongoose = require('mongoose');

const machineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    machineType: { type: String },
    imageUrl: { type: String },
    machineStatus: { 
        type: String, 
        default: "New" 
    },
    requestedBy: { type: String }, // User ki email ID
    requestDate: { type: Date, default: Date.now },
reviewComments: { type: String, default: "" },
lastReviewedBy: { type: String, default: "" }

});

module.exports = mongoose.model('Machine', machineSchema);