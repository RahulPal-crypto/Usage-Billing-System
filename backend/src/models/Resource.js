const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    firstHourRate: {
        type: Number,
        required: true,
        min: 0,
    },
    additionalHourRate: {
        type: Number,
        required: true,
        min: 0,
    },
});

const resourceSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        type: {
            type: String,
            required: true,
            trim: true,
        },
        capacity: {
            type: Number,
            required: true,
            min: 1,
        },
        activeCount: {
            type: Number,
            default: 0,
            min: 0,
        },
        services: {
            type: [serviceSchema],
            default: [],
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Resource', resourceSchema);
