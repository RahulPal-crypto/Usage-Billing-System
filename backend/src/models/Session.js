const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema(
    {
        resourceId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Resource',
            required: true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        serviceId: {
            type: mongoose.Schema.Types.ObjectId,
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
        userName: {
            type: String,
            required: true,
            trim: true,
        },
        startTime: {
            type: Date,
            required: true,
        },
        endTime: {
            type: Date,
            default: null,
        },
        status: {
            type: String,
            enum: ['ACTIVE', 'COMPLETED'],
            default: 'ACTIVE',
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Session', sessionSchema);
