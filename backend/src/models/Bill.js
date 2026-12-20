const mongoose = require('mongoose');

const billSchema = new mongoose.Schema(
    {
        sessionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Session',
            required: true,
            unique: true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        userName: {
            type: String,
            required: true,
        },
        resourceName: {
            type: String,
            required: true,
        },
        serviceName: {
            type: String,
            required: true,
        },
        durationMinutes: {
            type: Number,
            required: true,
        },
        billedHours: {
            type: Number,
            required: true,
        },
        firstHourRate: {
            type: Number,
            required: true,
        },
        additionalHourRate: {
            type: Number,
            required: true,
        },
        firstHourCharge: {
            type: Number,
            required: true,
        },
        additionalHoursCharge: {
            type: Number,
            required: true,
        },
        totalAmount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            default: 'INR',
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Bill', billSchema);
